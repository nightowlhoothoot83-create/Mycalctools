const ORIGIN="https://mycalctools.net";
const HOW={
"bmi-calculator":"Enter height and weight, choose metric or imperial units, then calculate to see the BMI value and the range it falls within.",
"calorie-calculator":"Enter age, sex, height and weight, select the activity level that best reflects a normal week, then calculate estimated maintenance calories and macros.",
"pregnancy-calculator":"Enter the first day of the last menstrual period and calculate to see the estimated pregnancy week, trimester and milestone dates.",
"ovulation-calculator":"Enter the first day of the last period and usual cycle length, then calculate the estimated fertile window, ovulation day and next period.",
"due-date-calculator":"Choose whether to calculate from the last menstrual period or conception date, enter that date, then review the estimated due date and pregnancy timeline.",
"sleep-cycle-calculator":"Choose whether you are planning a bedtime or wake-up time, enter the target time, then compare the suggested sleep-cycle options.",
"water-intake-calculator":"Enter body weight, choose the activity level and climate adjustment, then calculate a practical daily fluid target.",
"period-calculator":"Enter the most recent period start date, usual cycle length and period length, then generate the next three expected cycles and fertile windows.",
"kids-growth-calculator":"Enter the child's age in months, select sex, and enter height in centimetres and weight in kilograms. Calculate raw BMI only; no percentile, z-score or growth-reference classification is calculated.",
"loan-calculator":"Enter the amount borrowed, annual interest rate and loan term, choose the term unit, then calculate the repayment and total interest breakdown.",
"mortgage-calculator":"Enter the property price, deposit, interest rate and loan term, then compare the estimated repayment, principal and total interest.",
"tax-calculator":"Choose the country, enter gross annual income and any requested adjustments, then calculate the estimated tax and take-home pay.",
"pay-calculator":"Enter one pay amount, select whether it is hourly, weekly, fortnightly, monthly or annual, then convert it across the other pay periods.",
"insurance-calculator":"Enter the household, income, debt and cover details requested, then calculate a starting estimate before comparing formal insurance quotes.",
"rent-calculator":"Enter take-home income and the rent amount with their frequencies, then calculate the income share used by rent and the rental-stress guide.",
"electricity-calculator":"Enter appliance wattage, daily running time and electricity tariff, then calculate the daily, monthly and annual running-cost estimates.",
"australian-tax-calculator":"Enter annual gross income, work-related deductions and any deductible personal super contribution you want included, then calculate the estimated tax and take-home breakdown.",
"bas-gst-calculator":"Enter GST-inclusive sales and business purchases for the BAS period, then calculate GST collected, input credits and estimated net GST payable.",
"hecs-help-calculator":"Enter your current HECS-HELP debt balance and annual repayment income, then calculate the estimated compulsory repayment, weekly equivalent and simple payoff timeframe.",
"superannuation-calculator":"Enter the current balance, age, salary, contribution rate and assumed return, then calculate the projected retirement balance and compare contribution scenarios.",
"cost-of-living-calculator":"Enter household income and each regular expense category using the same time period, then calculate the surplus or shortfall and adjust individual costs to test a budget.",
"airfryer-calculator":"Enter the oven temperature and cooking time from the original recipe, then calculate the suggested air-fryer temperature and earlier check time.",
"boiled-egg-calculator":"Choose egg size, starting temperature and preferred centre, then calculate the suggested boiling time and start a separate kitchen timer when the water is ready.",
"recipe-scaling-calculator":"Enter the original and required serving counts, add each ingredient amount, then calculate the scaled quantities before adjusting seasoning and cooking time by judgement.",
"cups-grams-calculator":"Choose the ingredient, enter the cup or gram quantity and select the conversion direction, then calculate using that ingredient's approximate density.",
"pan-size-converter":"Enter the original pan shape and dimensions followed by the new pan dimensions, then calculate the recipe multiplier based on pan area.",
"age-calculator":"Enter the birth date and the date on which age should be measured, then calculate exact years, months and days plus the next-birthday countdown.",
"date-calculator":"Choose whether to add, subtract or compare dates, enter the starting date and day count or second date, then calculate the resulting date or interval.",
"fuel-cost-calculator":"Enter trip distance, vehicle fuel consumption and fuel price, choose matching units, then calculate total fuel required and estimated trip cost.",
"tip-calculator":"Enter the bill total, choose or enter the tip percentage and number of people, then calculate the tip, final bill and per-person share.",
"screen-time-calculator":"Add the time spent on each device or activity, then calculate the daily total and compare different days rather than relying on one unusual day.",
"concrete-calculator":"Choose slab or strip footing, or a round post hole, enter the dimensions in metres and the number of post holes if relevant, then calculate volume and approximate premix bag counts.",
"percentage-calculator":"Select the percentage question that matches the task, enter the two required values, then calculate and read the labelled result rather than swapping the inputs.",
"scientific-calculator":"Choose degrees or radians where relevant, enter the expression with brackets for the intended order, then calculate and check the displayed history before reusing a result.",
"etsy-calculator":"Enter the selling price, product and shipping costs plus applicable marketplace charges, then calculate net profit and margin before testing another price.",
"freelancer-calculator":"Enter the annual income target, expenses, tax allowance, working weeks and realistic billable hours, then calculate the minimum sustainable hourly rate.",
"freelancer-rate-calculator":"Enter annual business and personal income requirements, non-billable time and available working hours, then calculate the cost-recovery and recommended quote rates.",
"digital-product-calculator":"Enter the product price, platform and payment fees, production or delivery costs and sales target, then calculate net revenue per sale and required volume.",
"rainwater-calculator":"Enter roof catchment area, local annual rainfall, collection efficiency and tank assumptions, then calculate potential capture and compare it with expected demand.",
"solar-calculator":"Enter average daily electricity use in kWh, select the state sun-hours assumption, battery autonomy days and system voltage, then calculate panel count and nominal battery storage for installer review.",
"food-forest-calculator":"Enter the usable growing area, spacing and climate assumptions, then calculate an approximate plant count and compare layouts that leave room for paths and mature canopies.",
"converters/length-converter":"Enter the length, choose the original unit and destination unit, then convert while retaining only the precision justified by the starting measurement.",
"converters/weight-converter":"Enter the mass, choose the original and destination units, then convert and check whether the source specification uses metric, imperial or US conventions.",
"converters/volume-converter":"Enter the volume, select the original and destination units, then convert after confirming whether gallons or fluid ounces are US or imperial.",
"converters/temperature-converter":"Enter the temperature, choose Celsius, Fahrenheit or Kelvin as the starting and destination scales, then convert the value.",
"converters/speed-converter":"Enter the speed, choose the original and destination units, then convert and round the result to a sensible number of decimal places."
};
const INFO={
  "bmi-calculator": {
    "use": [
      "Checking an adult BMI from metric or imperial measurements.",
      "Seeing how a change in weight would move the BMI result while height stays the same."
    ],
    "note": "BMI does not measure body fat, muscle mass or fat distribution, so athletic builds and some population groups may be poorly represented."
  },
  "calorie-calculator": {
    "use": [
      "Estimating maintenance calories before planning meals.",
      "Comparing how different activity levels change an estimated daily energy requirement."
    ],
    "note": "Energy equations estimate population averages; individual needs can differ because of body composition, health, training and metabolism."
  },
  "pregnancy-calculator": {
    "use": [
      "Checking approximately how many weeks pregnant you are between appointments.",
      "Converting a due-date timeline into weeks and trimesters for personal planning."
    ],
    "note": "Pregnancy dating can change after ultrasound assessment or clinical review."
  },
  "ovulation-calculator": {
    "use": [
      "Estimating the middle of a regular menstrual cycle.",
      "Planning when to track ovulation signs such as temperature or test strips."
    ],
    "note": "Ovulation does not occur on exactly the same cycle day for everyone and can shift from month to month."
  },
  "due-date-calculator": {
    "use": [
      "Getting an initial estimated due date before the first dating scan.",
      "Comparing an LMP-based estimate with a known conception date."
    ],
    "note": "Only a small proportion of babies arrive on the estimated due date; it is a reference point rather than a promise."
  },
  "sleep-cycle-calculator": {
    "use": [
      "Finding several possible bedtimes before an early start.",
      "Comparing wake-up times after a late night."
    ],
    "note": "Sleep cycles vary in length and the calculator cannot know when you actually fall asleep."
  },
  "water-intake-calculator": {
    "use": [
      "Setting a rough daily water goal.",
      "Comparing estimated fluid needs on more active and less active days."
    ],
    "note": "Fluid needs also change with climate, pregnancy, illness, diet and some medications."
  },
  "period-calculator": {
    "use": [
      "Estimating when the next few periods may begin.",
      "Checking whether a planned trip or event overlaps an expected period."
    ],
    "note": "Cycle length can vary, particularly with stress, illness, hormonal changes and life stage."
  },
  "kids-growth-calculator": {
    "use": [
      "Recording a raw BMI alongside measured height, weight and age before a child-health appointment.",
      "Checking the arithmetic for 18 kg and 110 cm: 18 ÷ 1.1² = 14.9, without assigning a child weight category."
    ],
    "note": "This tool does not plot growth, save measurement history or calculate percentiles. Sex does not change raw BMI arithmetic; it matters when selecting an official growth chart."
  },
  "loan-calculator": {
    "use": [
      "Comparing repayments for two loan amounts or terms.",
      "Testing how a higher deposit or extra borrowing changes the repayment."
    ],
    "note": "Real loans may include fees, variable rates, redraw rules and repayment timing that change the final cost."
  },
  "mortgage-calculator": {
    "use": [
      "Checking a rough repayment before inspecting homes in a price range.",
      "Comparing shorter and longer mortgage terms."
    ],
    "note": "The estimate does not replace a lender assessment and may not include fees, offset-account effects or rate changes."
  },
  "tax-calculator": {
    "use": [
      "Comparing approximate take-home pay between salary offers.",
      "Turning an annual gross income into an estimated net amount for budgeting."
    ],
    "note": "Tax rules, thresholds and offsets change and individual circumstances can materially alter the result."
  },
  "pay-calculator": {
    "use": [
      "Converting an hourly rate into an annualised figure.",
      "Comparing jobs advertised using different pay periods."
    ],
    "note": "Actual payslips can differ because of tax, superannuation, overtime, allowances, leave and payroll conventions."
  },
  "insurance-calculator": {
    "use": [
      "Seeing how the fixed income and debt assumptions change a life-cover illustration.",
      "Preparing questions about existing cover, dependants and rebuilding costs before seeking advice."
    ],
    "note": "The life formula is ten times income plus debts plus $50,000 per dependant. Income protection is illustrated at 70% of annual income, and home cover at 80% of entered home value. These arbitrary planning assumptions do not establish suitable cover. Property market value is not a rebuilding estimate."
  },
  "rent-calculator": {
    "use": [
      "Checking what weekly rent fits within a chosen share of income.",
      "Comparing two rentals with different weekly costs."
    ],
    "note": "Affordable rent is personal and depends on debts, dependants, transport and other fixed costs."
  },
  "electricity-calculator": {
    "use": [
      "Estimating what a heater or air-conditioner costs to run each day.",
      "Comparing two appliances with different wattages."
    ],
    "note": "Actual bills can include supply charges, time-of-use tariffs, solar exports and tiered pricing."
  },
  "australian-tax-calculator": {
    "use": [
      "Estimating take-home pay from an annual income.",
      "Testing how deductions change an approximate taxable-income result."
    ],
    "note": "Tax law and thresholds can change, and offsets, residency, HELP debts and special circumstances may alter liability."
  },
  "bas-gst-calculator": {
    "use": [
      "Checking the GST component of sales or purchases.",
      "Preparing rough figures before reconciling a BAS in accounting software."
    ],
    "note": "BAS obligations can include PAYG and adjustments beyond the simple GST amounts shown here."
  },
  "hecs-help-calculator": {
    "use": [
      "Estimating how a salary change may affect compulsory HELP repayments.",
      "Including an approximate study-loan deduction in a take-home-pay budget."
    ],
    "note": "Repayment thresholds and indexation settings can change between financial years."
  },
  "superannuation-calculator": {
    "use": [
      "Comparing retirement balances under different contribution amounts.",
      "Testing the effect of starting additional contributions earlier."
    ],
    "note": "Investment returns, fees, tax, insurance and contribution rules can materially change real outcomes."
  },
  "cost-of-living-calculator": {
    "use": [
      "Building a first-pass monthly household budget.",
      "Comparing current expenses with a planned move or income change."
    ],
    "note": "Irregular costs such as repairs, annual bills and emergencies are easy to miss in a monthly snapshot."
  },
  "airfryer-calculator": {
    "use": [
      "Adapting a packet or recipe written for a conventional oven.",
      "Comparing suggested air-fryer time before cooking a smaller portion."
    ],
    "note": "Air fryers vary by basket size, wattage and airflow, so food should be checked before the calculated finish time."
  },
  "boiled-egg-calculator": {
    "use": [
      "Timing breakfast eggs to a preferred centre.",
      "Adjusting timing when moving between small and large eggs."
    ],
    "note": "Starting temperature, altitude, pan size and burner strength can shift the ideal time."
  },
  "recipe-scaling-calculator": {
    "use": [
      "Doubling a family recipe without recalculating each ingredient manually.",
      "Reducing a large recipe for a smaller household."
    ],
    "note": "Spices, raising agents and cooking times do not always scale perfectly in very large or very small batches."
  },
  "cups-grams-calculator": {
    "use": [
      "Converting a cup-based recipe for a kitchen scale.",
      "Switching between recipes written with volume and weight measurements."
    ],
    "note": "A cup of flour and a cup of sugar weigh different amounts, so ingredient selection matters."
  },
  "pan-size-converter": {
    "use": [
      "Adapting a cake recipe to a larger or smaller round tin.",
      "Comparing square and rectangular pans by area."
    ],
    "note": "Pan depth and desired cake thickness matter as well as surface area."
  },
  "age-calculator": {
    "use": [
      "Checking an exact age for a form or milestone.",
      "Finding age on a past or future date."
    ],
    "note": "Results depend on calendar month lengths and leap years, which is why simple day division can differ."
  },
  "date-calculator": {
    "use": [
      "Finding a deadline a fixed number of days from today.",
      "Working backwards from an event date to a preparation date."
    ],
    "note": "Calendar-day calculations may differ from business-day or working-day rules."
  },
  "fuel-cost-calculator": {
    "use": [
      "Budgeting fuel for a road trip.",
      "Comparing two vehicles with different fuel economy."
    ],
    "note": "Real consumption changes with load, traffic, towing, tyre pressure and driving conditions."
  },
  "tip-calculator": {
    "use": [
      "Splitting a restaurant bill evenly across a group.",
      "Comparing several tip percentages quickly."
    ],
    "note": "Tipping customs vary by country and venue."
  },
  "screen-time-calculator": {
    "use": [
      "Adding together screen time that is recorded on several devices.",
      "Comparing weekday and weekend habits."
    ],
    "note": "Not all screen use has the same purpose; work, study, social contact and passive entertainment can have different impacts."
  },
  "concrete-calculator": {
    "use": [
      "Estimating cubic metres for a small slab.",
      "Checking concrete volume for a rectangular footing or pad."
    ],
    "note": "Site shape, excavation tolerance, waste and uneven ground can increase the amount actually required."
  },
  "percentage-calculator": {
    "use": [
      "Checking discounts and mark-ups.",
      "Measuring percentage increase or decrease between two values."
    ],
    "note": "Percentage change and percentage-point change are different concepts."
  },
  "scientific-calculator": {
    "use": [
      "Checking a trigonometric value during study.",
      "Working with exponents, roots or logarithms without a handheld calculator."
    ],
    "note": "Angles use radians: sin(π ÷ 2) = 1. There is no degree toggle, factorial or natural-log button. Floating-point arithmetic can introduce small rounding errors."
  },
  "etsy-calculator": {
    "use": [
      "Testing whether a proposed selling price leaves enough margin.",
      "Comparing profit before and after a material or shipping cost increase."
    ],
    "note": "Marketplace fees, taxes, advertising charges and payment rates can change by region and account."
  },
  "freelancer-calculator": {
    "use": [
      "Testing whether a current client mix can meet an annual income target.",
      "Allowing for non-billable time when planning freelance capacity."
    ],
    "note": "Freelancers need to allow for tax, leave, software, insurance and unpaid administration as well as billable hours."
  },
  "freelancer-rate-calculator": {
    "use": [
      "Setting a minimum hourly rate before quoting new work.",
      "Seeing how fewer billable hours affect the rate required."
    ],
    "note": "Market pricing also depends on expertise, value, demand and project risk, not just cost recovery."
  },
  "digital-product-calculator": {
    "use": [
      "Testing several launch prices before publishing a product.",
      "Estimating the sales volume needed to reach a revenue target."
    ],
    "note": "Traffic, refunds, taxes, advertising and conversion rates can make real results very different from a simple model."
  },
  "rainwater-calculator": {
    "use": [
      "Estimating annual rainwater capture from a shed or house roof.",
      "Comparing how a larger roof changes potential collection."
    ],
    "note": "First-flush diversion, gutter losses, overflow and roof wetting reduce usable collection."
  },
  "solar-calculator": {
    "use": [
      "Comparing panel counts when daily use changes from 10 to 20 kWh under the same sun-hours assumption.",
      "Comparing nominal battery capacity for one versus two days of autonomy."
    ],
    "note": "Roof orientation, shading, inverter limits, tariffs, weather and battery efficiency all affect real performance."
  },
  "food-forest-calculator": {
    "use": [
      "Estimating how many plants may fit in a proposed growing area.",
      "Comparing wider and tighter spacing scenarios."
    ],
    "note": "Mature canopy size, climate, water, access paths and species relationships matter more than simple area division."
  },
  "converters/length-converter": {
    "use": [
      "Converting metres to feet for a building or room measurement.",
      "Changing kilometres to miles for travel comparisons."
    ],
    "note": "Keep enough decimal places for the precision of the original measurement."
  },
  "converters/weight-converter": {
    "use": [
      "Converting recipe or parcel weights.",
      "Comparing product specifications listed in different unit systems."
    ],
    "note": "Mass and force are technically different quantities, although everyday 'weight' conversions usually refer to mass."
  },
  "converters/volume-converter": {
    "use": [
      "Converting millilitres and litres for recipes or containers.",
      "Comparing fluid-ounce quantities on imported products."
    ],
    "note": "US and imperial gallons are different sizes, so choose the correct system where the tool offers it."
  },
  "converters/temperature-converter": {
    "use": [
      "Converting an overseas weather forecast.",
      "Adapting oven temperatures between Celsius and Fahrenheit."
    ],
    "note": "Temperature differences and absolute temperatures are not always converted the same way in scientific formulas."
  },
  "converters/speed-converter": {
    "use": [
      "Converting a vehicle speed between km/h and mph.",
      "Comparing running, cycling or wind speeds reported in different units."
    ],
    "note": "A converted value can imply more precision than the original measurement actually had."
  }
};
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"})[c]);
function cleanHref(v){
 if(!v||/^(?:#|mailto:|tel:|javascript:|data:)/i.test(v))return v;
 const strip=s=>{const m=String(s).match(/^([^?#]*)([?#][\s\S]*)?$/);let p=m?m[1]:s,q=m?.[2]||"";if(/\/index\.html$/i.test(p))p=p.replace(/\/index\.html$/i,"/");else if(/\.html$/i.test(p))p=p.replace(/\.html$/i,"");return p+q};
 if(/^https?:\/\//i.test(v)){try{const u=new URL(v);if(u.hostname.replace(/^www\./i,"").toLowerCase()!=="mycalctools.net")return v;u.protocol="https:";u.hostname="mycalctools.net";u.port="";u.pathname=strip(u.pathname);return u.href}catch{return v}}
 return strip(v);
}
function cleanPath(p){if(/\/index\.html$/i.test(p))return p.replace(/\/index\.html$/i,"/");if(/\.html$/i.test(p))return p.replace(/\.html$/i,"");return p||"/"}
const key=p=>cleanPath(p).replace(/^\/+|\/+$/g,"");
function pageIntro(html){
 const h=html.match(/<div\b[^>]*class=["'][^"']*\btool-header\b[^"']*["'][^>]*>[\s\S]*?<h1[^>]*>([\s\S]*?)<\/h1>[\s\S]*?<p[^>]*>([\s\S]*?)<\/p>/i);
 if(h)return {title:h[1].replace(/<[^>]+>/g," ").trim(),summary:h[2].replace(/<[^>]+>/g," ").replace(/&[a-z0-9#]+;/gi," ").trim()};
 const t=(html.match(/<title>([\s\S]*?)<\/title>/i)||[])[1]||"Calculator";
 const d=(html.match(/<meta\b[^>]*name=["']description["'][^>]*content=["']([^"']+)["']/i)||[])[1]||"";
 return {title:t.split("|")[0].trim(),summary:d.trim()};
}
function infoSection(html,path){
 if(/<section\b[^>]*data-adg-unique-info=["']true["']/i.test(html))return null;
 const d=INFO[key(path)];if(!d)return null;const intro=pageIntro(html);
 return `<section class="tool-info-section" aria-label="${esc(intro.title)} information" data-adg-unique-info="true">
 <div class="tool-info-panel"><h2>How to use this calculator</h2><p>${esc(HOW[key(path)])}</p></div>
 <div class="tool-info-panel"><h2>Useful real-world examples</h2><ul>${d.use.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>
 <div class="tool-info-panel"><h2>Important detail</h2><p>${esc(d.note)}</p></div>
 </section>`;
}
function rewrite(html,url){
 // Remove the old generated SEO filler. The tool-specific section above remains.
 html=html.replace(/<section\b[^>]*\bdata-static-seo=["']true["'][^>]*>[\s\S]*?<\/section>/gi,"");
 html=html.replace(/\bhref=(["'])([^"']+)\1/gi,(m,q,h)=>`href=${q}${cleanHref(h)}${q}`);
 const can=`<link rel="canonical" href="${url}">`,a=/<link\b[^>]*rel=["']canonical["'][^>]*>/i,b=/<link\b[^>]*href=["'][^"']+["'][^>]*rel=["']canonical["'][^>]*>/i;
 if(a.test(html))html=html.replace(a,can);else if(b.test(html))html=html.replace(b,can);else html=html.replace(/<\/head>/i,can+"</head>");
 html=html.replace(/<meta\b[^>]*property=["']og:url["'][^>]*>/i,`<meta property="og:url" content="${url}">`);
 const s=infoSection(html,new URL(url).pathname);
 if(s){const p=/<section\b[^>]*class=["'][^"']*\btool-info-section\b[^"']*["'][^>]*>[\s\S]*?<\/section>/i;if(p.test(html))html=html.replace(p,s);else if(/<div\b[^>]*class=["'][^"']*\brelated-section\b/i.test(html))html=html.replace(/<div\b[^>]*class=["'][^"']*\brelated-section\b/i,s+"$&");else html=html.replace(/<\/body>/i,s+"</body>")}
 return html;
}
async function getAsset(request,env,p,assetHost="mycalctools.net"){
 const u=new URL(request.url);
 u.protocol="https:";u.hostname=assetHost;u.port="";u.pathname=p;
 return env.ASSETS.fetch(new Request(u.href,request));
}
export default{async fetch(request,env){
 const u=new URL(request.url);
 const host=u.hostname.toLowerCase();
 const isPreview=host==="mycalctools.pages.dev"||host.endsWith(".mycalctools.pages.dev");
 if(!isPreview&&(u.protocol!=="https:"||host!=="mycalctools.net")){const t=new URL(u.href);t.protocol="https:";t.hostname="mycalctools.net";t.port="";return Response.redirect(t.href,301)}
 const aliases={"/privacy-policy":"/privacy","/privacy-policy/":"/privacy","/terms-of-use":"/terms","/terms-of-use/":"/terms","/converters/length":"/converters/length-converter","/converters/weight":"/converters/weight-converter","/converters/volume":"/converters/volume-converter","/converters/temperature":"/converters/temperature-converter","/converters/speed":"/converters/speed-converter"};
 if(aliases[u.pathname]){const t=new URL(u.href);t.pathname=aliases[u.pathname];return Response.redirect(t.href,301)}
 const p=cleanPath(u.pathname);if(p!==u.pathname){const t=new URL(u.href);t.pathname=p;return Response.redirect(t.href,301)}
 const r=await getAsset(request,env,p,isPreview?host:"mycalctools.net"),ct=r.headers.get("content-type")||"";
 if(r.ok&&p==="/script.js"){
   let js=await r.text();
   js=js.replace(/\/index\.html/g,"/").replace(/\.html(?=[\"'?#])/g,"");
   const h=new Headers(r.headers);h.delete("content-length");h.set("Content-Type","application/javascript; charset=utf-8");h.set("X-ADG-URL-Hygiene","clean-js-v2");
   return new Response(js,{status:r.status,statusText:r.statusText,headers:h});
 }
 if(!r.ok||!ct.includes("text/html"))return r;
 const body=rewrite(await r.text(),ORIGIN+p),h=new Headers(r.headers);h.delete("content-length");h.set("Content-Type","text/html; charset=utf-8");h.set("X-ADG-URL-Hygiene","clean-v3");h.set("X-ADG-Unique-Content",INFO[key(p)]?"tool-specific-v1":"not-applicable");
 return new Response(body,{status:r.status,statusText:r.statusText,headers:h});
}};
