import React from 'react'


const commentsData = [
    {

        name:"Kushall",
        text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
        replies:[
            {
                name:"Kushall",
                text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
            },
            {
                name:"Kushall",
                text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
            },
            {
                name:"Kushall",
                text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
            },
            {
                name:"Kushall",
                text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
            },
            {
                name:"Kushall",
                text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
            },
        ]
    },
    {

        name:"Kushall",
        text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
        replies:[
            {
                name:"Kushall",
                text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
            },
            {
                name:"Kushall",
                text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
            },
            {
                name:"Kushall",
                text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
            },
            {
                name:"Kushall",
                text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
            },
            {
                name:"Kushall",
                text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
            },
        ]
    },
    {

        name:"Kushall",
        text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
        replies:[
            {
                name:"Kushall",
                text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
                replies:[
                       {
                name:"Kushall",
                text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
                replies:[]
            },
                ]
            },
            {
                name:"Kushall",
                text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
                replies:[   {
                name:"Kushall",
                text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
                replies:[]
            },]

            },
            {
                name:"Kushall",
                text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
                                replies:[]

            },
            {
                name:"Kushall",
                text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
                replies:[]

            }
        ]
    },
    {

        name:"Kushall",
        text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
        replies:[]
    },
    {

        name:"Kushall",
        text:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.",
        replies:[]
    },
]


const Comment = ({data}) =>{
    const {name,text,replies} = data;
    return <div className='flex shadow-sm gap-4 bg-gray-100 p-2 rounded-lg my-2'>
        <img className='h-8' alt='user' src='https://cdn-icons-png.flaticon.com/512/149/149071.png'/>
    <div>
        <p>{name}</p>
        <p>{text}</p>
    </div>
    </div>

}


const CommentsList = ({comments}) =>{
 return comments?.map((comment,index)=>(
    <div key={index}> 
    <Comment  data={comment}/>
    <div className='pl-5 border border-l-black ml-5'>
        <CommentsList comments={comment.replies}/>
    </div>
    </div>

 ));
}
const CommentsContainer = () => {
  return (
    <div className='m-5 p-2'>
        <h1 className='text-2xl font-bold'>Comments:</h1>
        <CommentsList comments={commentsData}/>
    </div>
  )
}




export default CommentsContainer