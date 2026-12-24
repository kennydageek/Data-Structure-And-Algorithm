class Graph {
  constructor() {
    this.adjacencyList = {};
  }

  addVertex(name) {
    if (!this.adjacencyList[name]) {
      this.adjacencyList[name] = [];
    }
    return this.adjacencyList;
  }

  addEdge(vertex1, vertex2) {
    this.adjacencyList[vertex1].push(vertex2);
    this.adjacencyList[vertex2].push(vertex1);
  }

  removeEdge(vertex1, vertex2) {
    let v2Index = this.adjacencyList[vertex1].indexOf(vertex2);
    if (v2Index > -1) {
      this.adjacencyList[vertex1].splice(v2Index, 1);
    }

    let v1Index = this.adjacencyList[vertex2].indexOf(vertex1);
    if (v1Index > -1) {
      this.adjacencyList[vertex2].splice(v1Index, 1);
    }
  }

  removeVertex(vertex) {
    console.log(this.adjacencyList[vertex]);
    for (let i = 0; i < this.adjacencyList[vertex].length; i++) {
      this.removeEdge(vertex, this.adjacencyList[vertex][i]);
    }

    delete this.adjacencyList[vertex];
  }

  DFSRecursive(vertex) {
    const adjacencyList = this.adjacencyList;
    const result = [];
    const visited = {};

    function helper(vertex) {
      if (!vertex) return null;

      visited[vertex] = true;
      result.push(vertex);

      for (let i = 0; i < adjacencyList[vertex].length; i++) {
        if (!visited[adjacencyList[vertex][i]]) {
          helper(adjacencyList[vertex][i]);
        }
      }
      return result;
    }

    return helper(vertex);
  }

  DFSInterative(vertex) {
    const S = [vertex];
    const result = [];
    const visited = {};
    visited[vertex] = true;
    let poppedVertex;
    // S.push(vertex);

    while (S.length !== 0) {
      poppedVertex = S.pop();
      result.push(poppedVertex);

      this.adjacencyList[poppedVertex].forEach((neighbor) => {
        if (!visited[neighbor]) {
          visited[neighbor] = true;
          S.push(neighbor);
        }
      });
    }

    return result;
  }

  BFSIterative(vertex) {
    const queue = [vertex];
    const result = [];
    const visited = {};
    visited[vertex] = true;

    while (queue.length > 0) {
      const poppedVertex = queue.shift();
      result.push(poppedVertex);

      let neighbor = this.adjacencyList[poppedVertex];
      for (let i = 0; i < neighbor.length; i++) {
        if (!visited[neighbor[i]]) {
          visited[neighbor[i]] = true;
          queue.push(neighbor[i]);
        }
      }
    }

    return result;
  }
}

let g = new Graph();
g.addVertex('A');
g.addVertex('B');
g.addVertex('C');
g.addVertex('D');
g.addVertex('E');
g.addVertex('F');

g.addEdge('A', 'B');
g.addEdge('A', 'C');
g.addEdge('B', 'D');
g.addEdge('C', 'E');
g.addEdge('D', 'E');
g.addEdge('D', 'F');
g.addEdge('E', 'F');

console.log(g.BFSIterative('A'));

// const graph = {
//   a: ['c', 'b'],
//   b: ['d'],
//   c: ['e'],
//   d: ['f'],
//   e: [],
//   f: [],
// };

// function depthFirstPrint(graph, source) {
//   const stack = [source];

//   while (stack.length > 0) {
//     const current = stack.pop();
//     console.log(current);
//     for (let neighbor of graph[current]) {
//       stack.push(neighbor);
//     }
//   }
// }

// // depthFirstPrint(graph, 'a');

// // function depthFirstPrintRec(graph, source) {
// //   console.log(source);
// //   const current =

// //   for (let neighbor of graph[current]) {
// //     stack.push(neighbor);
// //   }
// // }

// // depthFirstPrintRec(graph, 'a');

// // function breadthFirstPrint(graph, source) {}
// // breadthFirstPrint(graph, 'a');

// function breadthFirstPrint(graph, source) {
//   const queue = [source];

//   while (queue.length > 0) {
//     const current = queue.shift();
//     console.log(current);

//     for (let neighbor of graph[current]) {
//       queue.push(neighbor);
//     }
//   }
// }

// breadthFirstPrint(graph, 'a');

// const hasPath = (graph, src, dst) => {
//   if (src === dst) return true;

//   for (let neighbor of graph[src]) {
//     if (hasPath(graph, neighbor, dst) === true) {
//       return true;
//     }
//   }

//   return false;
// };

// const hasPath = (graph, src, dst) => {
//   const queue = [src];

//   while (queue.length > 0) {
//     let current = queue.shift();
//     if (current === dst) return true;

//     for (let neighbor of graph[current]) {
//       queue.push(neighbor);
//     }
//   }

//   return false;
// };
