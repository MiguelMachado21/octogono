// Abre uma página no Chromium headless (passa o desafio de JS do ufcstats.com) e imprime o HTML.
const {chromium}=require(require('child_process').execSync('npm root -g').toString().trim()+'/playwright');
(async()=>{const u=process.argv[2], px=u.startsWith("https:")?process.env.HTTPS_PROXY:process.env.HTTP_PROXY;
const b=await chromium.launch(px?{proxy:{server:px}}:{});
const p=await b.newPage({ignoreHTTPSErrors:true,userAgent:"Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"});
await p.goto(u,{timeout:90000,waitUntil:"domcontentloaded"});
// espera o desafio de JS terminar (a página real tem as tabelas b-statistics / b-fight-details)
for(let i=0;i<45&&!/b-statistics__table|b-fight-details/.test(await p.content().catch(()=>""));i++)await p.waitForTimeout(1000);
process.stdout.write(await p.content());await b.close();})().catch(e=>{console.error(String(e).slice(0,400));process.exit(1)});
