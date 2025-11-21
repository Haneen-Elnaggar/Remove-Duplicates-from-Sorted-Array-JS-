var removeDuplicates = function(nums){
    var k=1;
    for(var i=1 ; i< nums.length ;++i){
        if(nums[i] !== nums[i-1]){
            nums[k] = nums[i]
            ++k;
        }

    }
    return k
};
