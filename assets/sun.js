// NOAA GML's approximate solar declination and equation of time, evaluated in UTC.
// https://gml.noaa.gov/grad/solcalc/solareqns.PDF
function subsolarPoint(date) {
  const y = date.getUTCFullYear();
  const start = Date.UTC(y,0,1);
  const days = (Date.UTC(y+1,0,1)-start)/86400000;
  const phase = (2*Math.PI/days)*((date.getTime()-start)/86400000 - 0.5);
  const sin = n => Math.sin(n*phase), cos = n => Math.cos(n*phase);
  const eq = 229.18*(0.000075 + 0.001868*cos(1) - 0.032077*sin(1) - 0.014615*cos(2) - 0.040849*sin(2));
  const latitude = (0.006918 - 0.399912*cos(1) + 0.070257*sin(1) - 0.006758*cos(2)
    + 0.000907*sin(2) - 0.002697*cos(3) + 0.00148*sin(3))*180/Math.PI;
  const minute = date.getUTCHours()*60 + date.getUTCMinutes() + date.getUTCSeconds()/60;
  const longitude = 180 - (minute + eq)/4;
  return [(longitude+540)%360-180, latitude];
}
