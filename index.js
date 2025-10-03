console.log("Linked up")

fetch("http://localhost:3000/api/items")
	.then(response => {
		console.log("The node application responsded");
		return response.json();

	}).then(data => {

		console.log("The data has been parsed into JSON");
		console.log(data);
	});