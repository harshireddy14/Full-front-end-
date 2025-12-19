const url = 'https://meteostat.p.rapidapi.com/point/monthly?lat=52.5244&lon=13.4105&alt=43&start=2020-01-01&end=2020-12-31';
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': 'afef6815ccmsh5542e0c03b7237bp178577jsn11e284028f99',
		'x-rapidapi-host': 'meteostat.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
	const result = await response.text();
	console.log(result);
} catch (error) {
	console.error(error);
}