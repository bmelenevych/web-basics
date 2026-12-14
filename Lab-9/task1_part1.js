const printStars = (startCount, difference, differenceChange) => {
    console.log('*'.repeat(startCount))

    let currentCount = startCount
    let currentDifference = difference

    while (currentDifference > 0) {
        console.log('*'.repeat(currentCount + currentDifference))
        currentCount += currentDifference
        currentDifference -= differenceChange
    }

    while (currentDifference <= difference) {
        console.log('*'.repeat(currentCount - currentDifference))
        currentCount -= currentDifference
        currentDifference += differenceChange
    }
}

printStars(9, 8, 2)