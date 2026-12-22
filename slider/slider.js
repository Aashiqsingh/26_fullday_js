let images = ["images.jpg","img2.jpg","img3.jpg","img4.jpg"];

let picture = document.getElementById("picture");
let currentIndex = 0;
const left = ()=>{

    //               1 + 4 - 1
    currentIndex = (currentIndex + images.length - 1) % images.length;
    console.log(currentIndex);

    picture.src = "../image/" + images[currentIndex];
    
    
    
}


const right = ()=>{
        //          1 + 1 % 4
    currentIndex = (currentIndex + 1) % images.length;
    picture.src = "../image/" + images[currentIndex];
}

// ../image/images.jpg