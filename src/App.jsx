//style imports
import "./styles/styles.css"
import "./styles/models.css"
import "./styles/all.min.css"

function App(){
    return(
        <>
            <header>
                <h1>Students</h1>
            </header>

            {/*this is for the main table section*/}
            <main>

            </main>

            {/*for when the user wants to add a student*/}
            <section className="modal hidden">

            </section>

            {/*the overlay*/}
            <div className="overlay hidden"></div>
        </>
    );
}
export default App