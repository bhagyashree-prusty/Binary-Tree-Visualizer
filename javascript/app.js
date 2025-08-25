let input;

function reset() {
  d3.selectAll('svg').remove();
}

function treeAndArray() {
  reset();
  let inputText = document.getElementById("array-input")
  document.querySelector('#visual-title').innerHTML = "Binary Tree And Array";
  document.querySelector('#instructions').innerHTML = "Click a value in the binary tree or array to highlight its corresponding location in the data structure.";
  if (inputText.value !== '') {
      input = inputText.value.trim().split(/\s+|\,+/g).map((num) => parseInt(num));
      createBinaryTreeAndArr(input)
  }
}

function heapify() {
  reset();
  let inputText = document.getElementById("array-input")
  if (inputText.value !== '') {
    input = inputText.value.trim().split(/\s+|\,+/g).map((num) => parseInt(num));
    makeHeap(input, input.length);
    createBinaryTreeAndArr(input);
    document.getElementById('instructions').innerHTML = "<p> Parent's value is always greater than or equal to the values of its children.</p>";
    document.getElementById('visual-title').innerHTML = "Max-Heap Binary Tree And Array";
  }
}

function createBinaryTreeAndArr(arr) {
  arrayContainer = createContainer("array-visual", arr, arr.length * 60, 100);
  let tree = new Tree()
  tree.createBinaryTree(input)
  createArray(arr, 2, 30, 50, 50);
let root = buildTree(arr, 0);
document.getElementById("tree-height").innerText = getHeight(root);
document.getElementById("tree-diameter").innerText = getDiameter(root);

// Auto-generate traversals
let res = [];
inorder(root, res);
document.getElementById("inorder-result").innerText = res.join(" , ");
res = [];
preorder(root, res);
document.getElementById("preorder-result").innerText = res.join(" , ");
res = [];
postorder(root, res);
document.getElementById("postorder-result").innerText = res.join(" , ");
res = [];
levelOrder(root, res);
document.getElementById("levelorder-result").innerText = res.join(" , ");


}

function createBinarySearchTree() {
  let inputText = document.getElementById("array-input");
  if (inputText.value !== '') {
    reset();
    input = inputText.value.trim().split(/\s+|\,+/g).map((num) => parseInt(num));
    input.sort((a, b) => a - b);
    document.querySelector('#visual-title').innerHTML = "Binary Search Tree";
    document.querySelector('#instructions').innerHTML = "The input data sorted and arranged into a Binary Search Tree.";

    bstRoot = null;
    input.forEach(v => { bstRoot = insertNode(bstRoot, v); }); // build bstRoot

    let tree = new Tree();
    tree.createBinarySearchTree(input);

    // Update sidebar info
    document.getElementById("tree-height").innerText = getHeight(bstRoot);
    document.getElementById("tree-diameter").innerText = getDiameter(bstRoot);
  }
}

function traverse(type) {
  if (!input || input.length === 0) return;

  let root = buildTree(input, 0);
  let result = [];

  if (type === "inorder") inorder(root, result);
  else if (type === "preorder") preorder(root, result);
  else if (type === "postorder") postorder(root, result);
  else if (type === "levelorder") levelOrder(root, result);

  // Display in sidebar
  document.getElementById(`${type}-result`).innerText = result.join("  ");
}

let bstRoot = null; // persistent root for BST

function insertBST() {
  let val = parseInt(document.getElementById("bst-value").value);
  if (isNaN(val)) return;
  bstRoot = insertNode(bstRoot, val);
  refreshBST();
}

function deleteBST() {
  let val = parseInt(document.getElementById("bst-value").value);
  if (isNaN(val)) return;
  bstRoot = deleteNode(bstRoot, val);
  refreshBST();
}

function refreshBST() {
  reset();
  let arr = [];
  inorder(bstRoot, arr);
  document.querySelector('#visual-title').innerHTML = "Binary Search Tree (Dynamic)";
  document.querySelector('#instructions').innerHTML = "Insert/Delete nodes dynamically.";
  let tree = new Tree();
  tree.createBinarySearchTree(arr);

  // update sidebar values
  document.getElementById("tree-height").innerText = getHeight(bstRoot);
  document.getElementById("tree-diameter").innerText = getDiameter(bstRoot);

  // update traversals
  let res = [];
  inorder(bstRoot, res);
  document.getElementById("inorder-result").innerText = res.join("  ");
  res = [];
  preorder(bstRoot, res);
  document.getElementById("preorder-result").innerText = res.join("  ");
  res = [];
  postorder(bstRoot, res);
  document.getElementById("postorder-result").innerText = res.join("  ");
  res = [];
  levelOrder(bstRoot, res);
  document.getElementById("levelorder-result").innerText = res.join("  ");
}








//default values
input = [10, 20, 60, 30, 70, 40, 50];
let inputTest = document.getElementById("array-input")
inputTest.value = input;
createBinaryTreeAndArr(input);