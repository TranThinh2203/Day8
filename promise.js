function getData(isWork) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (isWork) {
                resolve("Download complete!");
            } else {
                reject("Download fail!");
            }
        }, 2000);
    });
}

getData(true)
    .then((result) => console.log(result))
    .catch((error) => console.error(error));
    