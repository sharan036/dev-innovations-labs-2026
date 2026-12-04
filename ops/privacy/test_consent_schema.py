import contextlib
import io
import unittest

from check_consent_schema import HEADERS, check_tab


class SchemaTests(unittest.TestCase):
    def check(self, rows=4, columns=14, header=None, data=None, extras=None):
        tab = {'properties': {'gridProperties': {'rowCount': rows, 'columnCount': columns}},
               **(extras or {})}
        calls = []
        def mock(a1):
            calls.append(a1)
            if a1.endswith('K1:N1'):
                return header or []
            return data or []
        with contextlib.redirect_stdout(io.StringIO()) as output:
            result = check_tab(tab, 'HiringData', mock)
        return result, calls, output.getvalue()

    def test_blank_or_exact_headers_allow_preflight(self):
        for header in [None, [HEADERS]]:
            result, calls, output = self.check(header=header)
            self.assertTrue(result)
            self.assertEqual(calls, ["'HiringData'!K1:N1", "'HiringData'!K2:N4"])
            self.assertIn('occupied data/formula cells: 0', output)

    def test_private_values_formulas_and_unexpected_headers_block_without_dump(self):
        for data in [[['private synthetic value']], [['=""']], [[False]], [[0]]]:
            result, _, output = self.check(data=data)
            self.assertFalse(result)
            self.assertNotIn('private synthetic value', output)
            self.assertNotIn('=""', output)
        result, _, output = self.check(header=[['private synthetic header']])
        self.assertFalse(result)
        self.assertNotIn('private synthetic header', output)

    def test_size_and_structural_conflicts_block(self):
        self.assertFalse(self.check(columns=13)[0])
        self.assertFalse(self.check(rows=100_001)[0])
        self.assertFalse(self.check(extras={'protectedRanges': [{'range': {}}]})[0])
        self.assertFalse(self.check(extras={'merges': [{'startColumnIndex': 10, 'endColumnIndex': 11}]})[0])
        self.assertTrue(self.check(extras={'merges': [{'startColumnIndex': 0, 'endColumnIndex': 5}]})[0])


if __name__ == '__main__':
    unittest.main()
