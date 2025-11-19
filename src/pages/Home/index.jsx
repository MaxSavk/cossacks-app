import React from "react";
import Header from "../../widgets/Header";
import SideBar from "../../widgets/Sidebar";

const Home = () => {
    return (
        <div className="app-container" style={{ display: "flex" }}>
            <SideBar />
            <main>
                <Header />
                <h2>Welcome to GameMaster Hub!</h2>
                <p>Здесь будет ваша мини-энциклопедия юнитов и симулятор боев.</p>
            </main>
        </div>
    )
}

export default Home