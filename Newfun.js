// alternate elemten



// function getAlter(arr){

//     let res=[]

//     for(i=0;i<arr.length;i+=2){
//         // start 0; 0<7; 0+2=2
//         res.push(arr[i])// step 1 la print[10]
//         // step 2 2start from 2<7; 2+=4  arr[i] and index [30] 
//         //step3 satrt from 4 4<7 true ; 4+=4 arr[i]index[50]
//         //step start 6 6<7 true 6+=2 arr[i] index[70 6 th index]

//     }
//     return res

// }
// let arr=[10,20,30,40,50,60,70]
// console.log(getAlter(arr))
// Input: arr[] = [-5, 1, 4, 2, 12]
// Output: -5 4 12

// function alternateElements(arr){
//     let res=[]

//     for(i=0;i<arr.length;i+=2){
//         res.push(arr[i])

//     }
//     return res;
// }
// let arr=[-5, 1, 4, 2, 12]
// console.log(alternateElements(arr))

// function alterelement(arr){
    
//     let res=[]
//     for(i=0;i<arr.length;i+=2){
        
//         res.push(arr[i])
//         // index start from 0 ,then condtion 0<4 its true push arr[1]oth index index = 2 start 
// // step 2 index start from 2 then 2<4 true  pusharr[3] 2nd index then 4<4 false so loop stop 
//     }
//     return res
// }
// let arr=[1,2,3,4]
// // console.log(alterelement(arr))


// function alterelement(arr){
//     let res=[]  
//     for(let i=0;i<arr.length;i+=2){
//         res.push(arr[i])
    
//     }
//     return res
// }

// console.log(alterelement(arr))
// console.log(alterelement(arr))
// console.log(alterelement(arr))
// console.log(alterelement(arr))
// console.log(alterelement(arr))
// let arr=[1,2,3,4]
// function findnextElement(arr2,x1){
//     n=arr2.length
    
//     for(i=0;i<n;i++){
//         if(arr2[i]===5){
//             return i
//         }
//     }
//     return -1
    
    
// }
// let arr2=[10,8,30,4,5]
// let x1=5
// console.log(findnextElement(arr2,x1))



// function notpresentCheck(arr3,x3){
//     for(i=0;i<arr3.length;i++){
//         if(arr3[i] ===6){
//             return i
//         }
       
//     }
//     return -1
    
// }
// let arr3=[10,8,30]
// let x3 =6
// console.log(notpresentCheck(arr3,x3))


//Input: arr[] = [1, 4, 3, -5, -4, 8, 6]
//Output: [-5, 8]

//   function maxminarray(arr){

//     let min=arr[0] //1
//     let max=arr[0] // 1

//     for(i=1;i<arr.length;i++){
//         // step 1 =>  1<7,2<7,3<7,4<7,5<7,6<7,\7<7\  false
//         if(arr[i]<min){   // arr[4]<1, 3<1,-5<1 satisfy next-4<-5 ,8<-5,6<-5 false  
//             min=arr[i]
//         }
//         if(arr[i]>max){   // 4>1, 3>4,-5>4 ,-4>4,8>4 true ,6>8

// // //             max=arr[i]// 8 
// // //         }
// // //     }
// // //     return[ min ,max]
    


// // //   }


// // //   let arr= [1, 4, 3, -5, -4, 8, 6]
// // //   console.log(maxminarray(arr))


// // // Input: arr[] = [12, 3, 15, 7, 9]
// // // Output: [3, 15]

// // function arrayMaxandmin(arr){
// //     let min=arr[1]
// //     let max=arr[1]

// //     for(let i=0;i<arr.length;i++){
// //           // 1<5,2<5 ,3<5,4<5,5<5 loop stop
// //           if(arr[i]<=min){
// //             min=arr[i]       // 3<=3,false,15<=3,7<=3,9<=3
// //           }
// //           if(arr[i]>max){
// //             max=arr[i]   // 3>3,15>3,true ,7>15,9>15
// //           }
// //     }
// //     return [min,max]

// // }




// // let arr2=[12, 3, 15, 7, 9]
// // console.log(arrayMaxandmin(arr2))


// // function missingArray(arr){

// //     let n =arr.length+1
// //     let total=(n*(n+1))/2
// //     let sum=0

// //     for(i=0;i<arr.length;i++){
// //         sum+=arr[i]

// //     }
// //     return total-sum

// // }




// // let arr=[1,2,3,5]
// // console.log(missingArray(arr))


// // Input: arr[] = [8, 2, 4, 5, 3, 7, 1]
// // Output: 6
// // Explanation: All the numbers from 1 to 8 are present except 6.


// // function expectnumber(arr){
// //     let n =arr.length+1 //8
// //     let total=(n*(n+1))/2 ///  8*(9)/2=> 72/2=36
// //     let sum=0

// //     for( let i=0;i<arr.length;i++){
// //         sum+=arr[i]

// //     }
// //     return total-sum


// // }

// // // let arr=[8, 2, 4, 5, 3, 7, 1]
// // // console.log(expectnumber(arr))

// // function misarray(arr){
// //     let n=arr.length+1 // 2
// //     let total=(n*(n+1))/2 // 2(2+1)/2 =3
// //      let sum=0

// //      for(i=0;i<arr.length;i++){
// //         sum+= arr[i] // 

// //      }
// //      return total-sum
// // }
// // let arr=[1]
// // console.log(misarray(arr))


// function misArray(arr){
//     let n =arr.length+1// 6
// //     let total=(n*(n+1))/2 // 6*(7)/2  42/2 =>21

// //     let sum =0

// //     for( let i=0;i<arr.length;i++){
// //         sum+=arr[i]   //0+=1 ,2,4,5,6

// //     }
// //     return total-sum  // 21-18

    

// // }







// // let arr=[1, 2, 4, 5, 6]
// // console.log(misArray(arr))


// // function maxminarray(arr){
// //     let min=arr[0]
// //     let max=arr[0]


// //     for(i=0; i<arr.length;i++){  // step 0<5 1<5,2<5,3<5,4<5
// //         if(arr[i]<min){    // arr[i]  => 8<8 ,3<8 ,-2<8 ,10<-2, 6<-2   min array =-2
// //             min=arr[i]
// //         }
// //         if(arr[i]>max){   // 8>8 ,3>8,-2>8,10>8,6>10   max array=10
// //             max=arr[i]

// //         }

// //     }
// //     return [min,max]


// // }





// // let arr=[8, 3, -2, 10, 6]
// // console.log(maxminarray(arr))

// function misnumber(arr){

//     let n=arr.length+1   // 5
//     let total=(n*(n+1))/2      //   5* (6)/2  =>15

//     let sum=0

//     for(let i=0;i<arr.length;i++){   // 
//         sum+=arr[i]       // 0+=2 ,2+=3 ,1+=5 ,6+=5=11
//     }
//     return total-sum   // 15-11=4
    
// }


// let arr=[2, 3, 1, 5]

// console.log(misnumber(arr))



//  Input: arr[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], target = 15
// Output: [1, 5]
// Explanation: The sum of elements from 1st to 5th position is 15


function  findsubarray(arr,target){

    let sum=0
    let start=0

    for(let end=0;end<arr.length;end++){ ///  1<10,2<10,3<10,4<10,5<10,6<10,7<10,8<10,9<10,10<10
        sum+=arr[end]   // 0+1=1 ,1+2=3 ,3+3=6 6+4=10 10+5=15 sum=21
        while(sum>target && start <= end){ //  21>15 0<=4
            sum-=arr[start]    /// 21-1=20
            start++



        }

        if(sum===target){     //20 === 15 
            return [start+1 ,end+1] 
        }
    }
    return [-1]

}

let arr =[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
let target=15
console.log(findsubarray(arr,target))