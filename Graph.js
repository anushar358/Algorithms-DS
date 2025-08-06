class Graph{
    constructor(){
        this.adjancenyList={}
    }

    addVertex(vertex){
        if(!this.adjancenyList[vertex]){
            this.adjancenyList[vertex]=new Set()
        }
    }

    addEdge(vertex1,vertex2){
        if(!this.adjancenyList[vertex1]){
            this.adjancenyList[vertex1]=new Set()
        }
         if(!this.adjancenyList[vertex2]){
            this.adjancenyList[vertex2]=new Set()
        }
        this.adjancenyList[vertex1].add(vertex2)
        this.adjancenyList[vertex2].add(vertex1)
    }

    display(){
        for(let vertex in this.adjancenyList){
            console.log(vertex+"->"+[...this.adjancenyList[vertex]])
        }
    }

    hasEdge(vertex1,vertex2){
        return(
            this.adjancenyList[vertex1].has(vertex2) &&
            this.adjancenyList[vertex2].has(vertex1)
        )
    }

    removeEdge(vertex1,vertex2){
        this.adjancenyList[vertex1].delete(vertex2)
        this.adjancenyList[vertex2].delete(vertex1)
    }

    removeVertex(vertex){
        if(!this.adjancenyList[vertex1]){
            return
        }
        for (let adjacentVertex of this.adjancenyList[vertex]){
            this.removeEdge(vertex,adjacentVertex)
        }
        delete this.adjancenyList[vertex]
    }
}