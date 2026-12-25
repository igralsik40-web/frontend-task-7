//Promise
const get=document.getElementById("get")
const list=document.querySelector(".list")
const spinner=document.querySelector("#spinner")
const data = [
  {
    id: 1,
    title: "Laptop",
    img: "https://avatars.mds.yandex.net/i?id=4b3cdf2e299bd47d2679887b39e326f8_l-4569015-images-thumbs&n=13",
    storage: 16
  },
  {
    id: 2,
    title: "iPhone",
    img: "https://avatars.mds.yandex.net/get-mpic/20182864/2a0000019e16e2f36b4902623076d391825a/orig",
    storage: 256
  },
  {
    id: 3,
    title: "Headphone",
    img: "https://avatars.mds.yandex.net/get-mpic/4973279/2a00000194f6f617db1047b61b747f987b87/orig",
    storage: 0
  },
  {
    id: 4,
    title: "iPod",
    img: "https://avatars.mds.yandex.net/i?id=06bb1d9aea59f2518ef6975c5d01a410_l-5320304-images-thumbs&n=13",
    storage: 16
  }
];

//pending, fulfilled, reject
function getData(isData) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isData) {
        resolve(data);
      } else {
        reject("SOME ERROR");
      }
    }, 2000);
  });
}

get.onclick = () => {
    spinner.style.display="block"
    console.log(getData(true)
    .then((arr) => {
        console.log(arr);
        showData(arr)
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        console.log("Works anyways");
        spinner.style.display="none"
      })
  );
};

function showData(arr){
    list.innerHTML=""
    for (const item of arr) {
        list.innerHTML+=`
        <li>
          <img src="${item.img}"/>
          <h4>${item.title}</h4>
          <h6>${item.storage} mb</h6>
        </li>
        `
    }
}


  //promise (resolve, reject)
  //pending, fulfilled, reject
  //then, catch, finally