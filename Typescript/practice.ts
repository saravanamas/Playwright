let arr = [5, 2, 8, 2, 1, 5, 9, 3, 1];

    // Remove duplicates using Set
    let uniqueArray = [...new Set(arr)];

    // Sort in ascending order
    let sortedArray = uniqueArray.sort((a, b) => a - b);

    console.log("Original Array:", arr);
    console.log("After Removing Duplicates:", uniqueArray);
    console.log("Ascending Order:", sortedArray);