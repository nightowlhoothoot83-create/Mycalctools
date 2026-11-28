const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
function run(slug,fn,values={},after='') {const source=fs.readFileSync(slug+'.html','utf8');const nodes=new Proxy({}, {get:(all,id)=>all[id]||(all[id]={value:'',textContent:'',innerHTML:'',style:{},classList:{add(){}}})});Object.entries(values).forEach(([id,value])=>nodes[id].value=String(value));const context=vm.createContext({document:{addEventListener(){},getElementById:id=>nodes[id]}});for(const match of source.matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(match[1],context);if(after)vm.runInContext(after,context);context[fn]();return nodes;}
test('household and kitchen worked examples',()=>{
 for(const [slug,fn,input,id,expected] of [
 ['fuel-cost-calculator','calcFuel',{fDist:250,fEff:8,fPrice:200,fMonthly:1000},'fRVal','$40.00'],
 ['rent-calculator','calcRent',{rentInc:1200,rentAmt:450},'rentRVal','37.5%'],
 ['loan-calculator','calcLoan',{loanAmt:12000,loanRate:0,loanTerm:12,loanTermUnit:'months'},'loanMonthly','$1,000.00'],
 ['loan-calculator','calcLoan',{loanAmt:12000,loanRate:6,loanTerm:12,loanTermUnit:'months'},'loanMonthly','$1,032.80'],
 ['airfryer-calculator','calcAF',{afTemp:200,afTime:30,afFood:'0.9,0.8'},'afRVal','180°C'],
 ['freelancer-calculator','calcFR',{frInc:60000,frExp:12000,frHrs:30,frHol:4,frSup:10},'frRVal','$66.00'],
 ['pan-size-converter','calcPan',{panOld:'round,20,0',panNew:'round,23,0'},'panVal','1.32x'],
 ['cups-grams-calculator','calcCupsGrams',{cgIngredient:120,cgAmount:2},'cgVal','240 g']])assert.equal(run(slug,fn,input)[id].textContent,expected,slug);
 assert.equal(run('airfryer-calculator','calcAF',{afTemp:392,afTime:30,afFood:'0.9,0.8'},"_afU='f'").afRVal.textContent,'356°F');
});
test('fee examples and updated rates',()=>{
 assert.equal(run('etsy-calculator','calcEtsy',{etsyP:20,etsyS:0,etsyCOGS:3,etsyPlat:'etsy'}).etsyRVal.textContent,'$14.65');
 assert.equal(run('digital-product-calculator','calcDP',{dpPlat:'9.5,0.45',dpP:20,dpCOGS:3,dpMkt:0}).dpRVal.textContent,'$14.65');
 assert.equal(run('digital-product-calculator','calcDP',{dpPlat:'12.9,0.80',dpP:20,dpCOGS:3,dpMkt:0}).dpRVal.textContent,'$13.62');
});
test('tax examples, taper and zero income',()=>{
 for(const [income,country,result] of [[50000,'uk','£42,514'],[60000,'us','$54,980'],[125140,'uk','£82,624']])assert.equal(run('tax-calculator','calcTax',{txInc:income,txCountry:country}).txRVal.textContent,result);
 assert.doesNotMatch(run('tax-calculator','calcTax',{txInc:0,txCountry:'us'}).txRGrid.innerHTML,/NaN|Infinity/);
});
test('HELP caps repayment at debt balance',()=>{
 for(const [debt,income,result] of [[20000,80000,'$1,571'],[500,80000,'$500'],[0,200000,'$0']])assert.equal(run('hecs-help-calculator','calcHECS',{hecsDebt:debt,hecsInc:income}).hecsRVal.textContent,result);
});
test('zero return and invalid child measurements',()=>{
 assert.equal(run('superannuation-calculator','calcSuper',{supAge:35,supBal:50000,supSal:60000,supRate:12,supRet:65,supRtn:0}).supRVal.textContent,'$266,000');
 assert.match(run('kids-growth-calculator','calcKG',{kgAge:60,kgH:110,kgW:18}).kgRLbl.textContent,/14.9/);
 for(const values of [{kgAge:61,kgH:110,kgW:18},{kgAge:0,kgH:0,kgW:18},{kgAge:'',kgH:110,kgW:18}])assert.equal(run('kids-growth-calculator','calcKG',values).kgRVal.textContent,'Check measurements');
});
test('month-end age and same-day zero',()=>{
 const n=run('age-calculator','calcAge',{ageDob:'2026-01-31',ageAsOf:'2026-03-01'});assert.match(n.ageRGrid.innerHTML,/>Months<\/div><div[^>]*>1</);assert.match(n.ageRGrid.innerHTML,/>Days<\/div><div[^>]*>1</);
 assert.equal(run('age-calculator','calcAge',{ageDob:'2026-01-31',ageAsOf:'2026-01-31'}).ageRVal.textContent,0);
});
