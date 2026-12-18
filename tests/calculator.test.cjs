const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
function setup(){
  const element=()=>({_value:'',get value(){return this._value;},set value(v){this._value=String(v);},textContent:'',style:{},classList:{add(){},remove(){}},addEventListener(){}});
  const elements={percentage:element(),present:element(),total:element(),calculate:element(),result:element()};
  elements.percentage.value='75';
  const text=element(),info=[element(),element()],result=element();
  const context=vm.createContext({document:{getElementById:id=>elements[id],querySelector:s=>s==='.result-text'?text:result,querySelectorAll:()=>info}});
  vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,'../script.js'),'utf8'),context);
  return (present,total,target='75')=>{
    elements.present.value=String(present);elements.total.value=String(total);elements.percentage.value=String(target);
    context.calculateAttendance();
    return {message:text.textContent,current:info[0].textContent,future:info[1].textContent};
  };
}
test('80 percent target requires one class from three of four',()=>{
  assert.match(setup()(3,4,80).message,/attend 1 more/);
});
test('fractional class counts are rejected instead of truncated',()=>{
  for(const [p,t] of [[2.5,10],[2,10.5]])assert.match(setup()(p,t).message,/valid|whole/i);
});
test('blank, nonnumeric, unsafe and inconsistent counts are rejected',()=>{
  for(const [p,t] of [['',10],[1,''],['2oops',10],[-1,10],[11,10],[1,0],[1,Infinity],[1,Number.MAX_SAFE_INTEGER]]){
    const result=setup()(p,t);assert.match(result.message,/valid|whole/i);assert.equal(result.future,'');
  }
});
test('invalid target cannot produce Infinity or NaN',()=>{
  for(const target of ['',0,-1,101,'bad',75.5])assert.match(setup()(3,4,target).message,/valid|whole/i);
});
test('a hundred percent handles both attainable and impossible cases',()=>{
  const calculate=setup();assert.match(calculate(4,4,100).message,/0 more/);assert.match(calculate(3,4,100).message,/impossible/);
});
test('zero attendance remains valid',()=>assert.match(setup()(0,5,75).message,/attend 15 more/));
test('invalid input clears previous projections',()=>{
  const calculate=setup();calculate(30,50);const result=calculate(51,50);assert.equal(result.current,'');assert.equal(result.future,'');
});
test('integer decisions meet the target and are minimal for all small scenarios',()=>{
  const calculate=setup();
  for(const target of [75,80,90])for(let total=1;total<=100;total++)for(let present=0;present<=total;present++){
    const message=calculate(present,total,target).message;
    const n=Number(message.match(/(?:attend|for) (\d+) more/)[1]);
    if(present*100<target*total){
      assert((present+n)*100>=target*(total+n));
      assert(n===0||(present+n-1)*100<target*(total+n-1));
    }else{
      assert(present*100>=target*(total+n));
      assert(present*100<target*(total+n+1));
    }
  }
});
