// @ts-expect-error MDX module types are not declared in this project.
import Homepage from "./homepage.mdx"

const Home = () => {
  return (
    <div className="markdown">
      <Homepage />
    </div>
  )
}

export default Home