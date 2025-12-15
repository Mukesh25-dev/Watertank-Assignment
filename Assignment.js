function calculateUnits(heights) {

    // Edge case: less than 3 blocks cannot store water
    if (!heights || heights.length < 3) {
        return 0;
    }

    const n = heights.length;

    // Arrays to store maximum height on left and right
    const leftMax = new Array(n);
    const rightMax = new Array(n);

    // ===== Fill leftMax array =====
    leftMax[0] = heights[0];
    for (let i = 1; i < n; i++) {
        leftMax[i] = Math.max(leftMax[i - 1], heights[i]);
    }

    // ===== Fill rightMax array =====
    rightMax[n - 1] = heights[n - 1];
    for (let i = n - 2; i >= 0; i--) {
        rightMax[i] = Math.max(rightMax[i + 1], heights[i]);
    }

    // ===== Calculate total trapped water =====
    let totalWater = 0;

    for (let i = 0; i < n; i++) {
        const waterAtIndex =
            Math.min(leftMax[i], rightMax[i]) - heights[i];

        // Add only positive water values
        if (waterAtIndex > 0) {
            totalWater += waterAtIndex;
        }
    }

    return totalWater;
}
