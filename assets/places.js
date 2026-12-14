// One entry per point. Copy a line and change its fields to add a place.
// Photo paths are relative to assets/travel/. Use a new filename for a personal photo.
// lat = latitude, lon = longitude. Negative values mean south or west. Use an IANA time zone.
window.travelPlaces = [
  { id:"kenting", en:"Kenting", zh:"垦丁", area:["Pingtung, Taiwan","台湾屏东"], lat:21.94833, lon:120.77975, zone:"Asia/Taipei", photo:"kenting.webp", keywords:"台湾垦丁 臺灣墾丁 台灣墾丁 屏東 恆春 恒春 Kending Hengchun Kenting National Park" },
  { id:"white-mountains", en:"White Mountains", zh:"白山山脉", area:["New Hampshire, USA","美国新罕布什尔州"], lat:44.27, lon:-71.30, zone:"America/New_York", photo:"white-mountains.webp", regional:true, keywords:"White Mountains NH White Mountains, New Hampshire White Mountain National Forest 新罕布什尔州白山 新罕布什尔州的白山 白山山脈 新罕布夏州" },
  { id:"hong-kong", en:"Hong Kong", zh:"香港", area:["China","中国"], lat:22.2783, lon:114.1747, zone:"Asia/Hong_Kong", photo:"hong-kong.webp", keywords:"Hongkong HK 香港特别行政区" },
  { id:"loudi", en:"Loudi", zh:"娄底", area:["Hunan, China","中国湖南"], lat:27.7344, lon:111.9944, zone:"Asia/Shanghai", photo:"loudi.webp", keywords:"湖南娄底 婁底 Lou Di" },
  { id:"hualien", en:"Hualien", zh:"花莲", area:["Taiwan","台湾"], lat:23.9769, lon:121.6044, zone:"Asia/Taipei", photo:"hualien.webp", keywords:"台湾花莲 臺灣花蓮 台灣花蓮 Hualian" },
  { id:"taipei", en:"Taipei", zh:"台北", area:["Taiwan","台湾"], lat:25.0531, lon:121.5264, zone:"Asia/Taipei", photo:"taipei.webp", keywords:"台湾台北 臺灣臺北 台灣台北 Taibei" },
  { id:"ottawa", en:"Ottawa", zh:"渥太华", area:["Ontario, Canada","加拿大安大略省"], lat:45.4211, lon:-75.6903, zone:"America/Toronto", photo:"ottawa.webp", keywords:"加拿大渥太华 渥太華" },
  { id:"zhanjiang", en:"Zhanjiang", zh:"湛江", area:["Guangdong, China","中国广东"], lat:21.2339, lon:110.3875, zone:"Asia/Shanghai", photo:"zhanjiang.webp", keywords:"中国湛江 广东湛江 廣東 Zhan Jiang" },
  { id:"beijing", en:"Beijing", zh:"北京", area:["China","中国"], lat:39.9075, lon:116.3972, zone:"Asia/Shanghai", photo:"beijing.webp", keywords:"Peking" },
  { id:"shanghai", en:"Shanghai", zh:"上海", area:["China","中国"], lat:31.2222, lon:121.4581, zone:"Asia/Shanghai", photo:"shanghai.webp" },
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
