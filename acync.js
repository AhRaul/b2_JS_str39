/**
//обращение к тестовой заготовке списка пользователей
console.log(fetch("https://api.randomuser.me/?nat=US&results=1"));
**/
//-----
/**
//Ещё, преобразовать ответ в JSON
//Вслучае успехного выплонения ожидающей функции fetch
//будет выполнена внутренняя функция .then
fetch("https://api.randomuser.me/?nat=US&results=1").then(res =>
	console.log(res.json())
);
**/
//-----
/**
//Вариант, где Больше последовательных действий
fetch("https://api.randomuser.me/?nat=US&results=1")
	.then(res => res.json())
	.then(json => json.results)
	.then(console.log)
	.catch(console.error);
**/
//-----
/**
//Использование Async и await вместо .then
const getFakePerson = async() => {
	let res = await fetch("https://api.randomuser.me/?nat=US&results=1");
	let { results } = res.json();
	console.log(results);
};
getFakePersons();
**/
//-----
/**
//Тоже самое, но с обработкой ошибок
const getFakePerson = async() => {
	try {
		let res = await fetch("https://api.randomuser.me/?nat=US&results=1");
		let { results } = res.json();
		console.log(results);
	} catsh (error) {
		console.error(error);
	}
};

getFakePerson()
**/
//-----

//Сборка промисов
const getPeople = count =>
	new Promise((resolves, rejects) => {
		const api = `https://api.randomuser.me/?nat=US&results=${count}`;
		const request = new XMLHttpRequest();
		request.open("GET", api);
		request.onload = () =>
			request.status === 200
				? resolves(JSON.parse(request.response).results)
				: reject(Error(request.statusTest));
		request.onerror = err => rejects(err);
		request.send();
	});

getPeople(5)
	.then(members => console,log(members))
	.catch(error => console.error(`getPeople failed: ${error.message}`)
);