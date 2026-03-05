if ('serviceWorker' in navigator){
    console.log('serviceWorker es compatible');

    window.addEventListener('load', function(){
        this.navigator.serviceWorker.register('./sw.js')
            .then(reg => console.log('ServiceWorker registrado con exito: (Scope: ', reg.scope, ')'))
            .catch(err => console.log('Fallo en el registro del serviceworker:', err));
    })
} else {
    console.log('ServiceWorker no es compatible');
}