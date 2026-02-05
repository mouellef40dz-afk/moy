function calculate() {
  // جلب الدرجات و حساب معدل كل مادة
  const getAvg = (cc, ex, ccWeight) => {
    const ccVal = parseFloat(document.getElementById(cc).value) || 0;
    const exVal = parseFloat(document.getElementById(ex).value) || 0;
    return (ccVal * ccWeight) + (exVal * (1 - ccWeight));
  };

  const comp_avg = getAvg('comp_cc', 'comp_ex', 0.50);
  const ro_avg   = getAvg('ro_cc',   'ro_ex',   0.50);
  const gl_avg   = getAvg('gl_cc',   'gl_ex',   0.33);
  const net_avg  = getAvg('net_cc',  'net_ex',  0.50);
  const os_avg   = getAvg('os_cc',   'os_ex',   0.50);
  const db_avg   = getAvg('db_cc',   'db_ex',   0.50);
  const si_avg   = getAvg('si_cc',   'si_ex',   0.50);

  // عرض معدل كل مادة
  document.getElementById('comp_avg').textContent = comp_avg.toFixed(2);
  document.getElementById('ro_avg').textContent   = ro_avg.toFixed(2);
  document.getElementById('gl_avg').textContent   = gl_avg.toFixed(2);
  document.getElementById('net_avg').textContent  = net_avg.toFixed(2);
  document.getElementById('os_avg').textContent   = os_avg.toFixed(2);
  document.getElementById('db_avg').textContent   = db_avg.toFixed(2);
  document.getElementById('si_avg').textContent   = si_avg.toFixed(2);

  // حساب المعدل العام الموزون
  const totalWeighted = 
    (comp_avg * 2) +
    (ro_avg   * 2) +
    (gl_avg   * 2) +
    (net_avg  * 3) +
    (os_avg   * 3) +
    (db_avg   * 2) +
    (si_avg   * 2);

  const moyenne = totalWeighted / 16;

  // عرض النتيجة
  document.querySelector('#finalResult span').textContent = moyenne.toFixed(2);

  // تغيير لون حسب النتيجة (اختياري)
  const resultEl = document.querySelector('#finalResult');
  if (moyenne >= 16)      resultEl.style.background = '#ecfdf5';
  else if (moyenne >= 14) resultEl.style.background = '#eff6ff';
  else if (moyenne >= 10) resultEl.style.background = '#fef3c7';
  else                    resultEl.style.background = '#fee2e2';
}