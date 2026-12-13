// One entry per point. Copy a line and change its fields to add a place.
// Photo paths are relative to assets/travel/. Use a new filename for a personal photo.
// lat = latitude, lon = longitude. Negative values mean south or west. Use an IANA time zone.
window.travelPlaces = [
  { id:"macau", en:"Macau", zh:"澳门", area:["China","中国"], lat:22.1987, lon:113.5439, zone:"Asia/Macau", photo:"macau.webp" },
  { id:"changsha", en:"Changsha", zh:"长沙", area:["Hunan, China","中国湖南"], lat:28.2282, lon:112.9388, zone:"Asia/Shanghai", photo:"changsha.webp" },
  { id:"boston", en:"Boston", zh:"波士顿", area:["Massachusetts, USA","美国马萨诸塞州"], lat:42.3601, lon:-71.0589, zone:"America/New_York", photo:"boston.webp" },
  { id:"tampa", en:"Tampa", zh:"坦帕", area:["Florida, USA","美国佛罗里达州"], lat:27.9506, lon:-82.4572, zone:"America/New_York", photo:"tampa.webp" },
  { id:"new-york", en:"New York City", zh:"纽约", area:["New York, USA","美国纽约州"], lat:40.7128, lon:-74.0060, zone:"America/New_York", photo:"new-york.webp" },
  { id:"washington", en:"Washington, D.C.", zh:"华盛顿特区", area:["United States","美国"], lat:38.9072, lon:-77.0369, zone:"America/New_York", photo:"washington.webp" },
  { id:"portland", en:"Portland", zh:"波特兰", area:["Maine, USA","美国缅因州"], lat:43.6591, lon:-70.2568, zone:"America/New_York", photo:"portland.webp" },
  { id:"vermont", en:"Vermont", zh:"佛蒙特州", area:["United States","美国"], lat:44.075, lon:-72.65, zone:"America/New_York", photo:"vermont.webp", regional:true },
  { id:"dallas", en:"Dallas", zh:"达拉斯", area:["Texas, USA","美国得克萨斯州"], lat:32.7767, lon:-96.7970, zone:"America/Chicago", photo:"dallas.webp" },
  { id:"los-angeles", en:"Los Angeles", zh:"洛杉矶", area:["California, USA","美国加利福尼亚州"], lat:34.0522, lon:-118.2437, zone:"America/Los_Angeles", photo:"los-angeles.webp" },
  { id:"san-francisco", en:"San Francisco", zh:"旧金山", area:["California, USA","美国加利福尼亚州"], lat:37.7749, lon:-122.4194, zone:"America/Los_Angeles", photo:"san-francisco.webp" },
  { id:"san-diego", en:"San Diego", zh:"圣地亚哥", area:["California, USA","美国加利福尼亚州"], lat:32.7157, lon:-117.1611, zone:"America/Los_Angeles", photo:"san-diego.webp" },
  { id:"tucson", en:"Tucson", zh:"图森", area:["Arizona, USA","美国亚利桑那州"], lat:32.2226, lon:-110.9747, zone:"America/Phoenix", photo:"tucson.webp" },
  { id:"phoenix", en:"Phoenix", zh:"凤凰城", area:["Arizona, USA","美国亚利桑那州"], lat:33.4484, lon:-112.0740, zone:"America/Phoenix", photo:"phoenix.webp" },
  { id:"budapest", en:"Budapest", zh:"布达佩斯", area:["Hungary","匈牙利"], lat:47.4979, lon:19.0402, zone:"Europe/Budapest", photo:"budapest.webp" },
  { id:"london", en:"London", zh:"伦敦", area:["United Kingdom","英国"], lat:51.5074, lon:-0.1278, zone:"Europe/London", photo:"london.webp" },
  { id:"turkey", en:"Türkiye", zh:"土耳其", area:["Europe & Asia","欧亚交界"], lat:39, lon:35, zone:"Europe/Istanbul", photo:"turkey.webp", regional:true, keywords:"Turkey" },
  { id:"tokyo", en:"Tokyo", zh:"东京", area:["Japan","日本"], lat:35.6762, lon:139.6503, zone:"Asia/Tokyo", photo:"tokyo.webp" },
  { id:"incheon", en:"Incheon", zh:"仁川", area:["South Korea","韩国"], lat:37.4563, lon:126.7052, zone:"Asia/Seoul", photo:"incheon.webp" }
];
