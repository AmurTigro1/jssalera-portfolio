import ButtonComponent from './button'

export default async function Contact() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1/posts");
    const posts = await response.json();
    console.log(posts);
  return (
    <div>
        Contact Page
        <ButtonComponent/>
    </div>
  )
}
