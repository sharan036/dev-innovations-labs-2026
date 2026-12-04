#!/usr/bin/env python3
"""Read-only consent-column preflight; no private values, credentials or files in output."""
import json
import subprocess
import sys
import urllib.error
import urllib.parse
import urllib.request

PROJECT = 'beermuggame-e46d3'
REGION = 'us-central1'
SERVICE_ACCOUNT = f'contactus@{PROJECT}.iam.gserviceaccount.com'
SCOPE = 'https://www.googleapis.com/auth/spreadsheets.readonly'
HEADERS = ['Consent Notice Version', 'Consent Purpose', 'Consent Acknowledgment',
           'Consent Withdrawn At (UTC)']
TARGETS = {'ContactUs': (5, 'F', 'I'), 'HiringData': (10, 'K', 'N')}
MAX_SCAN_ROWS = 100_000


class CheckError(Exception):
    pass


def gcloud(*args):
    result = subprocess.run(['gcloud', *args, '--project=' + PROJECT,
                             '--billing-project=' + PROJECT, '--quiet', '--verbosity=error'],
                            capture_output=True, text=True, timeout=40, check=False)
    if result.returncode != 0:
        raise CheckError('Existing gcloud credentials/configuration did not authorize the check.')
    return result.stdout.strip()


def api(url, token, payload=None):
    body = None if payload is None else json.dumps(payload).encode()
    request = urllib.request.Request(url, data=body, headers={
        'Authorization': 'Bearer ' + token, 'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(request, timeout=30) as response:
            body = response.read(2 * 1024 * 1024 + 1)
            if len(body) > 2 * 1024 * 1024:
                raise CheckError('Inspection response exceeded the safety bound; review privately in Sheets.')
            return json.loads(body)
    except urllib.error.HTTPError as exc:
        raise CheckError(f'Read-only preflight API returned HTTP {exc.code}.') from None


def check_tab(tab, title, get_values):
    offset, first, last = TARGETS[title]
    grid = tab['properties'].get('gridProperties', {})
    columns = grid.get('columnCount', 0)
    rows = grid.get('rowCount', 0)
    print(f'{title}: grid={rows} rows x {columns} columns; target={first}:{last}')
    if rows < 1 or columns < offset + 4:
        print('  BLOCKED: insufficient grid capacity; no write attempted.')
        return False
    if rows > MAX_SCAN_ROWS:
        print('  BLOCKED: grid exceeds bounded inspection; review privately in Sheets.')
        return False

    def overlaps(cell_range):
        # Omitted endpoints are unbounded; detect potential conflicts conservatively.
        return (cell_range.get('startColumnIndex', 0) < offset + 4
                and cell_range.get('endColumnIndex', columns) > offset)

    structural_conflicts = sum(overlaps(item) for item in tab.get('merges', []))
    structural_conflicts += sum(overlaps(item.get('range', {}))
                                for item in tab.get('protectedRanges', []))
    structural_conflicts += sum(overlaps(item.get('range', {}))
                                for item in tab.get('filterViews', []))
    if 'basicFilter' in tab:
        structural_conflicts += overlaps(tab['basicFilter'].get('range', {}))

    header = get_values(f"'{title}'!{first}1:{last}1")
    cells = ((header[0] if header else []) + [''] * 4)[:4]
    blank = all(value == '' for value in cells)
    exact = cells == HEADERS
    state = 'EMPTY' if blank else 'EXACT' if exact else 'CONFLICT'
    data_cells = 0
    if not (blank or exact) or structural_conflicts:
        print(f'  Header: {state}; structural conflicts: {structural_conflicts}. BLOCKED.')
        return False
    for start in range(2, rows + 1, 5000):
        end = min(start + 4999, rows)
        for row in get_values(f"'{title}'!{first}{start}:{last}{end}"):
            data_cells += sum(value != '' for value in row)
        if data_cells:
            print(f'  Header: {state}; occupied data/formula cells found: {data_cells} (scan stopped). BLOCKED.')
            return False
    print(f'  Header: {state}; occupied data/formula cells: 0; structural conflicts: 0.')
    return True


def main():
    base_args = ('functions', 'describe', 'app', '--gen2', '--region=' + REGION)
    identity = gcloud(*base_args, '--format=value(serviceConfig.serviceAccountEmail)')
    if identity != SERVICE_ACCOUNT:
        raise CheckError('Unexpected backend runtime identity; no inspection attempted.')
    spreadsheet_id = gcloud(*base_args, '--format=value(serviceConfig.environmentVariables.SPREADSHEET_ID)')
    if not spreadsheet_id:
        raise CheckError('Spreadsheet configuration not readable; inspect privately in Sheets.')
    user_token = gcloud('auth', 'print-access-token')
    # Only uses existing IAM permission. No policy/API/credential changes; token is in memory.
    token = api('https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/'
                + urllib.parse.quote(identity, safe='') + ':generateAccessToken',
                user_token, {'scope': [SCOPE], 'lifetime': '600s'})['accessToken']
    del user_token
    root = 'https://sheets.googleapis.com/v4/spreadsheets/' + urllib.parse.quote(spreadsheet_id, safe='')
    query = urllib.parse.urlencode({'fields': 'sheets(properties(title,gridProperties),merges,protectedRanges(range),basicFilter(range),filterViews(range))'})
    metadata = api(root + '?' + query, token)
    tabs = {tab['properties']['title']: tab for tab in metadata.get('sheets', [])}

    def get_values(a1):
        query = urllib.parse.urlencode({'valueRenderOption': 'FORMULA', 'fields': 'values'})
        return api(root + '/values/' + urllib.parse.quote(a1, safe='') + '?' + query,
                   token).get('values', [])

    results = []
    for title in TARGETS:
        if title not in tabs:
            print(f'{title}: missing. BLOCKED.')
            results.append(False)
        else:
            results.append(check_tab(tabs[title], title, get_values))
    if not all(results):
        print('Schema preflight: BLOCKED. Do not edit columns or enable consent.')
        return 1
    print('Schema preflight: PASS (prospective columns only; no mutations).')
    print('Manually verify legacy header meanings, named ranges, formulas and downstream dependencies.')
    return 0


if __name__ == '__main__':
    try:
        sys.exit(main())
    except (CheckError, OSError, ValueError, KeyError, subprocess.TimeoutExpired) as exc:
        # Do not print traceback, response body, command output, URL, or credentials.
        if isinstance(exc, CheckError):
            print(str(exc), file=sys.stderr)
        else:
            print('Read-only check unavailable or unexpected response.', file=sys.stderr)
        print('Use the authorized Sheets UI for private inspection; do not grant new permissions.', file=sys.stderr)
        sys.exit(1)
