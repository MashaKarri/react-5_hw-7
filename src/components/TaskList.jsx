import { Component } from "react";
import { GrTask } from "react-icons/gr";
import {
  Wrapper,
  Title,
  InputRow,
  Input,
  AddButton,
  Empty,
  List,
  ListItem,
  TaskText,
  DeleteButton,
} from "./TaskList.styled.js";

export class TaskList extends Component {
  state = {
    tasks: [
      {
        id: 1,
        text: "Знайти найтихіше місце у своєму місті та провести там годину без гаджетів",
      },
      { id: 2, text: "Пройти 10 000 кроків незнайомим маршрутом" },
      {
        id: 3,
        text: "Подивитися документальний фільм на тему, яка раніше не цікавила",
      },
      {
        id: 4,
        text: "Зателефонувати комусь із дитинства, кого не чув 10+ років",
      },
      {
        id: 5,
        text: "Знайти найстарішу будівлю в місті та дізнатися її історію",
      },
      {
        id: 6,
        text: "Зняти коротке відео про свій день і змонтувати його як кінотрейлер",
      },
      {
        id: 7,
        text: "Зібрати колекцію із 10 каменів на вулиці та розфарбувати їх",
      },
    ],
    inputValue: "",
  };

  removeTask = (id) => {
    this.setState((currentState) => ({
      tasks: currentState.tasks.filter((task) => task.id !== id),
    }));
  };

  addTask = () => {
    const text = this.state.inputValue.trim();
    if (!text) return;
    this.setState((currentState) => ({
      tasks: [
        ...currentState.tasks,
        {
          id: Math.max(...currentState.tasks.map((task) => task.id), 0) + 1,
          text: text,
        },
      ],
      inputValue: "",
    }));
  };

  render() {
    const { tasks, inputValue } = this.state;
    return (
      <Wrapper>
        <Title>
          <GrTask />
          Список завдань
        </Title>

        <InputRow>
          <Input
            placeholder="Введіть нове завдання"
            value={inputValue}
            onChange={(event) =>
              this.setState({ inputValue: event.target.value })
            }
            onKeyDown={(event) => event.key === "Enter" && this.addTask()}
          />
          <AddButton onClick={this.addTask}>Додати</AddButton>
        </InputRow>

        {tasks.length === 0 ? (
          <Empty>Поки що завдань немає</Empty>
        ) : (
          <List>
            {tasks.map((task, index) => (
              <ListItem key={task.id}>
                <TaskText>
                  {index + 1}. {task.text}
                </TaskText>
                <DeleteButton onClick={() => this.removeTask(task.id)}>
                  Видалити
                </DeleteButton>
              </ListItem>
            ))}
          </List>
        )}
      </Wrapper>
    );
  }
}
