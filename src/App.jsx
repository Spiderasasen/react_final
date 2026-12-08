//style imports
import "./styles/styles.css"
import "./styles/models.css"
import "./styles/all.min.css"
import Section from "./components/Section.jsx";
import Table from "./components/Table.jsx";

function App(){
    return(
        <>
            <header>
                <h1>Students</h1>
            </header>

            {/*this is for the main table section*/}
            <main>
                <Table/>
            </main>

            {/*for when the user wants to add a student*/}
            <Section/>
            {/*the overlay*/}
            <div className="overlay hidden"></div>
        </>
    );
}
export default App