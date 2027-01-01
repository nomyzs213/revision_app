import { useState } from "react";
import TopMenu from "../general_components/top_menu/top_menu.jsx";
import Footer from "../general_components/footer/footer.jsx";
import "../../global_styles.css";
import "./choose_test.css";

const ChooseTest = () => {
  const [testType, setTestType] = useState("html");
  const [questionCount, setQuestionCount] = useState(15);
  const [timed, setTimed] = useState(false);
  const [timeLimit, setTimeLimit] = useState("30");


  const redirectToTest = (e) => {
    e.preventDefault();
    const params = new URLSearchParams({
      questionsAmount: questionCount,
      timeLimit: timed ? timeLimit : false,
      moduleName: testType
    });

    window.location.href=`/pages/test.html?${params.toString()}`;
    // console.log(params.toString());
  }

  return (
  <>
      <TopMenu />
      <main className="choose-test">
        <h1>Wybierz test</h1>
        <p className="choose-test-intro">
          Ustaw zakres i rozpocznij sprawdzian.
        </p>

        <form>
          <fieldset>
            <legend>Zakres testu</legend>
            <div className="test-options">
              {["html", "css", "js"].map((type) => (
                <label
                  className={`test-option ${testType === type ? "selected" : ""}`}
                  key={type}
                >
                  <input
                    type="radio"
                    name="type"
                    value={type}
                    checked={testType === type}
                    onChange={() => {setTestType(type); }}
                  />
                  <span>{type}</span>
                </label>
              ))}
              <label className="test-option locked">
                <input
                  type="radio"
                  name="type"
                  disabled
                />
                <span>
                  Mieszanka
                  <small>HTML + CSS + JavaScript</small>
                  <small>
                    Odblokuje się po ukończeniu wszystkich modułów i lekcji.
                  </small>
                </span>
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend>Liczba pytań</legend>
            <div className="question-counts">
              {[15, 30, 45, 60].map((count) => (
                <label
                  className={`count-option ${questionCount === count ? "selected" : ""}`}
                  key={count}
                >
                  <input
                    type="radio"
                    name="questions"
                    value={count}
                    checked={questionCount === count}
                    onChange={() => setQuestionCount(count)}
                  />
                  {count}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Limit czasu</legend>
            <label className="time-option">
              <input
                type="checkbox"
                name="timed"
                value="1"
                checked={timed}
                onChange={(event) => setTimed(event.target.checked)}
              />
              Ustaw limit czasu
            </label>
            {timed && (
              <label className="time-limit">
                Czas w minutach
                <input
                  type="number"
                  name="minutes"
                  min={10}
                  max={240}
                  value={timeLimit}
                  onChange={(event) => setTimeLimit(event.target.value)}
                  required
                />
              </label>
            )}
          </fieldset>

          <button className="start-test" type="submit" onClick={(e) => redirectToTest(e)}>
            Rozpocznij test
          </button>
        </form>
      </main>
      <Footer />
    </>
  );
};

export default ChooseTest;
