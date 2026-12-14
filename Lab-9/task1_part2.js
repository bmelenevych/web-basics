const customSetTimeout = (seconds) => {
    const stopAt = new Date(Date.now() + seconds * 1000)

    while (stopAt > new Date());
}

const now = new Date()
customSetTimeout(10)
const then = new Date()

console.log(now)
console.log(then)

// But there is a problem. customSetTimeout execute will block EventLoop, which caused freeze of application.

// If we want to solve it in browser we need to use requestAnimationFrame recursive invokes to not freeze out UI
// And also we cannot block our thread, so we need to pass callback, which will be executed after unfreeze

const customSetTimeoutBrowser = (seconds, callback) => {
    const stopAt = new Date(Date.now() + seconds * 1000)

    const check = () => {
        if (stopAt < new Date()) {
            callback()
        } else {
            requestAnimationFrame(check)
        }
    }

    requestAnimationFrame(check)
}

// But in Node.js there is no UI and no requestAnimationFrame, so we need to separate this case
// To not block EventLoop in Node.js we can use setImmediate recursive invokes to yield control to I/O
// And instead of callback we can wrap it into Promise so we can pause execution cleanly with async/await

const customSetTimeoutNode = (seconds) => {
    return new Promise((resolve) => {
        const stopAt = Date.now() + seconds * 1000

        const check = () => {
            if (Date.now() >= stopAt) {
                resolve()
            } else {
                setImmediate(check)
            }
        }

        setImmediate(check)
    })
}