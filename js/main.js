let buscar=document.getElementById('buscar');

buscar.addEventListener('input',(e)=>{
    e.preventDefault();
    let buscarNombre=document.getElementById('buscar')
    buscarProducto(buscarNombre.value);
})

function buscarProducto(producto){
    
   
     fetch('https://fakestoreapi.com/products')
     .then(response=>response.json())
     .then(data=>{
      
         
         let filtrado=data.filter(data=>data.title.toLowerCase().includes(producto.toLowerCase()));
         if(filtrado){
                mostrarProductos(filtrado);
         }
       
     })
}
   
  

function consumirApiProductos(){
    fetch('https://fakestoreapi.com/products')
    .then(response=>response.json())
    .then(data=>{
        mostrarProductos(data)})

}



function mostrarProductos(data){
    let contenido='';
    for(let datos of data){
        contenido+=`
                <div class='container'>
                    <div class='title'>${datos.title}</div>
                    <div class='container_img'>
                     <img src='${datos.image}' class="image"  alt="">
                    </div>
                    <div class='description' >${datos.description}</div>
                    <div class='category'>${datos.category}</div>

                    <div class="price" >$ ${datos.price}</div>
                </div>
        
            `
            ;
    }
   document.getElementById('main').innerHTML=contenido;


}

 fetch('https://fakestoreapi.com/products')
    .then(response=>response.json())
    .then(data=>{
        const buscarCategoria=[...new Set(data.map(data=>{return data.category}))]
        let contenidoCategoria=`<option value="all">--Seleccione Categoria--</option>`
        for(categoria of buscarCategoria){
                contenidoCategoria+=`<option value="${categoria}" class='option'>${categoria}</option>`
        }
        document.getElementById('buscar_categoria').innerHTML=contenidoCategoria;
    })

function BuscarCategoria(){
   
    let select=document.getElementById('buscar_categoria')
    console.log(select.value);
    fetch('https://fakestoreapi.com/products')
    .then(response=>response.json())
    .then(data=>{
        console.log(select.value);
        if(select.value!="all"){

       
        let filtrarCategoria=data.filter(data=>data.category===select.value);
            
       
        mostrarProductos(filtrarCategoria);
        }else{
             mostrarProductos(data);
        }
      
    })

}