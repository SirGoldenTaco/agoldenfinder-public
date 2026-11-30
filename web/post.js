(function (P) {
  var f = document.createElement("form"); f.method = "POST"; f.action = P.action; f.enctype = "multipart/form-data"; f.acceptCharset = "utf-8";
  for (var k in P.fields) { var i = document.createElement("input"); i.type = "hidden"; i.name = k; i.value = P.fields[k] === "@b64" ? P.b64 : P.fields[k]; f.appendChild(i); }
  if (P.fileField) {
    var bin = atob(P.b64), u = new Uint8Array(bin.length); for (var n = 0; n < bin.length; n++) u[n] = bin.charCodeAt(n);
    var inp = document.createElement("input"); inp.type = "file"; inp.name = P.fileField;
    var dt = new DataTransfer(); dt.items.add(new File([u], P.name, { type: P.mime })); inp.files = dt.files; f.appendChild(inp);
  }
  (document.body || document.documentElement).appendChild(f); f.submit(); return true;
})
