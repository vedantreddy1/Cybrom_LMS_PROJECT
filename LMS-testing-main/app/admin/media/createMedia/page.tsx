import MediaForm from "../mediaForm";


interface MediaFormProps{
    initialState?:{
        title:string,
        imageUrl:string,
        category:string
    }
}


export default function CreateMediaPage(){

    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold">Create Media</h1>
        <MediaForm/>
      </div>
    );

}