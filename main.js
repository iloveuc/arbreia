/*
récupérer racine
créer nouvel input
"quels sont les enfants de x (entrez avec un ; comme séparateur)"
"laisser vide si pas d'enfants"
répéter pour chaque enfant
*/

let arbreNull = new noeud(null);
let racine = null; 

function ajoutNoeud(){
	//console.log("hello!"); //ok
	let valP = document.getElementById('parent').value;
	let valE = document.getElementById('enfant').value;

	//console.log(valP, valE);

	while(!valP || !valE){
		alert("remplir les deux champs svp!");
		break;
	}

	/*step 1: ajouter noeud*/
	insert(racine, valP, new noeud(valE));
	//console.log(racine);

	/*step 2: actualiser l'arbre*/
	//méthode: suppression div dessin, recréation avec appel de level order
	
	
}

function createTree(rac){
	//console.log(rac); //ok
	racine = new noeud(rac);
	let divi = document.getElementById('init');
	divi.remove();
	
	let arbol = document.getElementById('arbre');
	let creator = document.createElement('div');
	creator.setAttribute("id","createur");

	let p = document.createElement('p');
	p.innerHTML = "entrez en premier le noeud parent et en deuxième le noeud enfant";
	creator.appendChild(p);
	
	let inputParent = document.createElement('input');
	inputParent.setAttribute("id","parent");
	inputParent.setAttribute("type","number");
	/*let newContent = document.createTextNode("entrez ici le noeud parent");
	inputParent.appendChild(newContent);*/
	
	let inputEnfant = document.createElement('input');
	inputEnfant.setAttribute("id","enfant");
	inputEnfant.setAttribute("type","number");
	/*let newContent2 = document.createTextNode("entrez ici le noeud enfant");
	inputEnfant.appendChild(newContent2);*/

	let button = document.createElement("button");
  button.setAttribute("type", "button");
  button.innerHTML = "Valider choix";
  button.setAttribute("onclick","ajoutNoeud()");

	creator.appendChild(inputParent);
	creator.appendChild(inputEnfant);
	creator.appendChild(button);

	let draw = document.createElement('div');
	draw.setAttribute("id","affichage");

	let p2 = document.createElement('p');
	p2.innerHTML = "affichage de l'arbre: ";
	draw.appendChild(p2);
	let newContent = document.createTextNode(racine.valeur);
	draw.appendChild(newContent);

	arbol.appendChild(creator);
	arbol.appendChild(draw);
	
	
}

function createTreeNull(){
	let divi = document.getElementById('init');
	divi.remove();
	//return arbreNull;
}

/* utiliser level order pour affichage de l'arbre */
//https://www.geeksforgeeks.org/insertion-in-n-ary-tree-in-given-order-and-level-order-traversal/