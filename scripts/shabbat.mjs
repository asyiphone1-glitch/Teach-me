// teach-me — 🕯️ שקט בשבת (ישיבת צוות 5.12.2026, אושר ע״י ההורה, עומר)
// אין שום התראה מ-40 דקות לפני השקיעה ביום שישי ועד 40 דקות אחרי השקיעה בשבת (פתח תקווה).
// השקיעה מחושבת לבד לכל תאריך (נוסחת NOAA המקוצרת), כך שזה עובד גם בחורף וגם בקיץ.
const LAT=32.09, LON=34.88, BEFORE=40, AFTER=40;

function ilParts(t){
  const f=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Jerusalem',year:'numeric',month:'2-digit',day:'2-digit',weekday:'short'});
  const p=Object.fromEntries(f.formatToParts(new Date(t)).map(x=>[x.type,x.value]));
  return {day:p.year+'-'+p.month+'-'+p.day,wd:p.weekday};
}
const rad=x=>x*Math.PI/180, deg=x=>x*180/Math.PI;
/* זמן השקיעה (במילישניות UTC) בתאריך YYYY-MM-DD */
export function sunset(day){
  const [y,m,d]=day.split('-').map(Number);
  const N=Math.round((Date.UTC(y,m-1,d)-Date.UTC(y,0,0))/864e5);
  const lngH=LON/15, t=N+((18-lngH)/24);
  const M=0.9856*t-3.289;
  let L=(M+1.916*Math.sin(rad(M))+0.020*Math.sin(rad(2*M))+282.634)%360; if(L<0) L+=360;
  let RA=deg(Math.atan(0.91764*Math.tan(rad(L)))); RA=(RA+360)%360;
  RA=(RA+Math.floor(L/90)*90-Math.floor(RA/90)*90)/15;
  const sinD=0.39782*Math.sin(rad(L)), cosD=Math.cos(Math.asin(sinD));
  const cosH=(Math.cos(rad(90.833))-sinD*Math.sin(rad(LAT)))/(cosD*Math.cos(rad(LAT)));
  const H=deg(Math.acos(cosH))/15;
  let UT=(H+RA-0.06571*t-6.622-lngH)%24; if(UT<0) UT+=24;
  return Date.UTC(y,m-1,d)+UT*3600e3;
}
/* האם עכשיו שבת (מכניסת שבת ועד צאת שבת)? */
export function isShabbat(now=Date.now()){
  const {day,wd}=ilParts(now);
  if(wd==='Fri') return now>=sunset(day)-BEFORE*6e4;
  if(wd==='Sat') return now<sunset(day)+AFTER*6e4;
  return false;
}
export function ilWeekday(now=Date.now()){ return ilParts(now).wd; }
