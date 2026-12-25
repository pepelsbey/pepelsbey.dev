(g=>{var h,a,k,p='The Google Maps JavaScript API',c='google',l='importLibrary',q='__ib__',m=document,b=window;b=b[c]||(b[c]={});var d=b.maps||(b.maps={}),r=new Set,e=new URLSearchParams,u=()=>h||(h=new Promise(async(f,n)=>{await (a=m.createElement('script'));e.set('libraries',[...r]+'');for(k in g)e.set(k.replace(/[A-Z]/g,t=>'_'+t[0].toLowerCase()),g[k]);e.set('callback',c+'.maps.'+q);a.src=`https://maps.${c}apis.com/maps/api/js?`+e;d[q]=f;a.onerror=()=>h=n(Error(p+' could not load.'));a.nonce=m.querySelector('script[nonce]')?.nonce||'';m.head.append(a)}));d[l]?console.warn(p+' only loads once. Ignoring:',g):d[l]=(f,...n)=>r.add(f)&&u().then(()=>d[l](f,...n))})({
	key: 'AIzaSyC1vfMs6nu_l-Niyr3RxMdrhicenBu5Trk',
	v: 'weekly',
});

const mapConfig = {
	zoom: {
		default: 3,
		location: 14
	},
	mapId: 'ddaed61e12642fd8',
	mapType: 'roadmap'
};

async function loadMap(latitude, longitude, zoomLevel) {
	try {
		const { Map } = await google.maps.importLibrary('maps');
		const { AdvancedMarkerElement } = await google.maps.importLibrary('marker');

		const position = {
			lat: Number(latitude),
			lng: Number(longitude)
		};

		const map = new Map(document.getElementById('map'), {
			zoom: zoomLevel,
			center: position,
			mapTypeId: mapConfig.mapType,
			mapId: mapConfig.mapId
		});

		const answer = document.createElement('img');
		answer.src = '/projects/is-geolocation-part-of-html5/images/answer.svg';
		answer.alt = 'No.';
		answer.style.transform = 'translate(64px, 0)';

		new AdvancedMarkerElement({
			position,
			map,
			content: answer,
			title: 'No.'
		});
	} catch (error) {
		console.error('Error loading map:', error);
	}
}

function getRandomCoordinate(max) {
	return (Math.cos(Math.random() * max) * max).toFixed(6);
}

function successPosition({ coords }) {
	loadMap(
		coords.latitude,
		coords.longitude,
		mapConfig.zoom.location,
	);
}

function errorPosition() {
	loadMap(
		getRandomCoordinate(70),
		getRandomCoordinate(180),
		mapConfig.zoom.default
	);
}

function initGeolocation() {
	if (!navigator.geolocation) {
		errorPosition();
		return;
	}

	navigator.geolocation.getCurrentPosition(
		successPosition,
		errorPosition,
	);
}

initGeolocation();
