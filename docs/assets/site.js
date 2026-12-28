// Links zum Repository automatisch aus der GitHub-Pages-Adresse ableiten (nutzer.github.io/repo)
(function(){
  var h=location.hostname, p=location.pathname.split('/').filter(Boolean);
  var repo = (h.endsWith('.github.io') && p[0]) ? 'https://github.com/'+h.split('.')[0]+'/'+p[0] : null;
  function set(sel,url){document.querySelectorAll(sel).forEach(function(a){ if(url){a.href=url;a.target='_blank';a.rel='noopener'} })}
  set('.js-repo',repo);
  set('.js-releases',repo&&repo+'/releases/latest');
  set('.js-docs',repo&&repo+'#ersteinrichtung');
  // Aktuelle Versionsnummer direkt von GitHub (letztes Release), damit die Seite nicht veraltet.
  if(repo){
    fetch('https://api.github.com/repos/'+repo.split('github.com/')[1]+'/releases/latest',{headers:{Accept:'application/vnd.github+json'}})
      .then(function(r){return r.ok?r.json():null})
      .then(function(r){
        if(!r||!r.tag_name) return;
        var v=String(r.tag_name).replace(/^v/,'').replace(/\.0$/,'');
        document.querySelectorAll('.js-version').forEach(function(e){e.textContent='Version '+v});
        // Direkt-Downloads der aktuellen Dateien; ohne passende Datei bleibt der Link auf der Release-Seite.
        var assets=r.assets||[];
        var exe=assets.filter(function(a){return /setup\.exe$/i.test(a.name)})[0];
        var app=assets.filter(function(a){return /\.appimage$/i.test(a.name)})[0];
        if(exe) set('.js-dl-windows',exe.browser_download_url);
        if(app) set('.js-dl-linux',app.browser_download_url);
      })
      .catch(function(){});
  }
})();
