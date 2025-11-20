function Random(){
  var number=(Math.random()*100).toFixed(2);
  return <h1>My number is : {number}</h1>
}

export default Random;