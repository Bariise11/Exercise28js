function getSuccessMessage() {
    return new Promise((resolve, reject) =>{
        setTimeout(() => {
            const success = true;
            if(success) {
                resolve({id:1, name: "john"})
            }else {
                reject("failed message")
            }

        },2000);
    })
}

 async function displayUserData() {
    try {
    const message = await getSuccessMessage();
    console.log(message)
    }catch(err) {
        console.log("failed message")
    }


}
displayUserData();
