function clearInputs(){
  document.getElementById('wordInput').value = '';
  document.getElementById('defInput').value = '';
  document.getElementById('q').value = '';
}

document.getElementById('lookup').onclick=()=>{
  lookup(document.getElementById('q').value);
  clearInputs();
};
document.getElementById('q').onkeydown=e=>{
  if(e.key==='Enter'){ lookup(e.target.value); clearInputs(); }
};

document.getElementById('addBtn').onclick=()=>{
  addWord(document.getElementById('wordInput').value,document.getElementById('defInput').value);
  clearInputs();
};
document.getElementById('updateBtn').onclick=()=>{
  updateWord(document.getElementById('wordInput').value,document.getElementById('defInput').value);
  clearInputs();
};
document.getElementById('deleteBtn').onclick=()=>{
  deleteWord(document.getElementById('wordInput').value);
  clearInputs();
};
