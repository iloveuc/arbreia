//arbre: pas forcément binaire, prends en entrée ce que veux l'utilisateur

//titre mail: TD BFS nom
// rendre un PDF!!!!



class noeud {
  valeur;
	enfants = [];

	constructor(valeur){
		this.valeur = valeur;
	}

}

function insert(root, parent, node) {
    // Root is empty then the node will
    // become the root
    if (!root) {
        root = node;
    } else {
        if (root.valeur === parent) {
            root.enfants.push(node);
        } else {
            // Recursive approach to
            // insert the child
            let l = root.enfants.length;
 
            for (let i = 0; i < l; i++) {
                if (root.enfants[i].val === parent) {
                    insert(root.enfants[i], parent, node);
                } else {
                    insert(root.enfants[i], parent, node);
                }
            }
        }
    }
}

function BFS(root){ //todo
		
} 

function DFS(root){ //todo
		
}