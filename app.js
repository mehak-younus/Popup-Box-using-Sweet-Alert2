swal.fire({
    title:"Are you sure?",
    text:'You want to delete this file',
    icon:'warning'
})


Swal.fire({
  title: "The Internet?",
  text: "That thing is still around?",
  icon: "question"
});

swal.fire({
    title:'Oops...',
    text:'Something went wrong!',
    icon:'error',
    footer:'<a href="#">Why do I have this issue?</a>',
})


Swal.fire({
  title: "Drag me!",
  icon: "success",
  draggable: true
});


Swal.fire({
icon: "success",
  title: "Your work has been saved",
});

    

Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) Swal.fire({
    title: "Deleted!",
    text: "Your file has been deleted.",
    icon: "success"
  });
});


swal.fire({
    title:'My country',
    text:'welcome To our beautiful pakistan',
    imageUrl:"https://www.mondayfeelings.com/wp-content/uploads/2022/07/Pakistan_Fairy-Meadows.jpg",
    imageWidth:300,
    imageHeight:200,

})


swal.fire({
    title:'ELAN',
    text:'Welcome to our Website where you have fun with lots of winning prizes. ',
    imageUrl:"https://img.magnific.com/free-vector/cute-mascot-smiling-emoji-kawaii_24877-81509.jpg?semt=ais_hybrid&w=740&q=80",
    imageWidth:100,
    imageHeight:100,
    background:'rgb(238, 247, 124)',
    color:'blue',
    confirmButton:true,
    confirmButtonColor:'rgb(241, 24, 187)'
})










