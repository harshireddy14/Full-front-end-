setInterval(function() {
  var d = new Date();
  var s = d.getSeconds() + d.getMilliseconds()/1000;
  var m = d.getMinutes() + d.getSeconds()/60;
  var h = d.getHours() + d.getMinutes()/60;
document.getElementById("second").setAttribute('transform', "rotate(" + (s * 6) + ")");
document.getElementById("minute").setAttribute('transform', "rotate(" + (m * 6) + ")"); 
document.getElementById("hour").setAttribute('transform', "rotate(" + (h * 30 ) + ")");
  
document.getElementById("Day").textContent = d.getDate();

}, 100);