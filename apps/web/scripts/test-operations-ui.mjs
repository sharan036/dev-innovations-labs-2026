import { cpSync, constants, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { runChild, temporaryTestEnvironment, withTemporaryDirectory } from './temporary-test-output.mjs';

// Build a disposable local app with fixture routes; never write mock auth routes
// into the actual src/app tree or copy any .env files.
const root=process.cwd();
process.exitCode = await withTemporaryDirectory('dil-operations-ui-', async temp => {
  for(const item of ['package.json','package-lock.json','next.config.ts','tsconfig.json','postcss.config.mjs','eslint.config.mjs','src','public','scripts','tests','node_modules']) {
    cpSync(join(root,item),join(temp,item),{recursive:true,mode:constants.COPYFILE_FICLONE,verbatimSymlinks:true});
  }
  const fixture=join(temp,'src','app','ui-fixture');
  mkdirSync(fixture);
  writeFileSync(join(fixture,'page.tsx'),`import QRCode from 'qrcode';
import { OperationsPreview } from '../../../tests/fixtures/operations-preview';
export default async function Page({searchParams}:{searchParams:Promise<{screen?:string}>}) {
  const {screen}=await searchParams;
  return <OperationsPreview key={screen} screen={screen??'login'} qr={await QRCode.toDataURL('Synthetic visual fixture only')}/>;
}
`);
  return runChild(process.execPath,[join(temp,'node_modules','@playwright','test','cli.js'),'test','--config','tests/fixtures/playwright.operations.config.ts'],{
    cwd:temp,
    env:{...temporaryTestEnvironment(temp),PLAYWRIGHT_LAYOUT_OUTPUT_DIR:join(temp,'results')},
  });
});
