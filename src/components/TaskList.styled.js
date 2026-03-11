import styled from "styled-components";

export const Wrapper = styled.div`
  max-width: 600px;
  margin: 40px auto;
  padding: 28px;
  background: #fff;
  border-radius: 7px;
  border: 1px solid #cfceceff;
  font-family: "Titillium Web", sans-serif;
`;

export const Title = styled.h2`
  font-family: "Cascadia Mono", sans-serif;
  font-size: 27px;
  word-spacing: -7px;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
`;

export const InputRow = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 24px;
`;

export const Input = styled.input`
  flex: 1;
  padding: 10px 12px;
  border: 1px solid #c9c9c9ff;
  border-radius: 6px;
  font-size: 16px;
  outline: none;

  &::placeholder {
    color: rgba(119, 119, 119, 1);
  }

  &:focus {
    border-color: #9e9d9dff;
  }
`;

export const AddButton = styled.button`
  padding: 10px 18px;
  background: #1b1818ff;
  color: #ffffffff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-family: "Titillium Web", sans-serif;
  font-size: 15px;

  &:hover {
    background: #000000ff;
  }
`;

export const Empty = styled.p`
  color: #cd0000ff;
  font-size: 16px;
  margin-top: 12px;
`;

export const List = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

export const ListItem = styled.li`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid #dededeff;

  &:last-child {
    border-bottom: none;
  }
`;

export const TaskText = styled.p`
  margin: 0;
  font-size: 16px;
  text-align: start;
  line-height: 1.5;
  flex: 1;
`;

export const DeleteButton = styled.button`
  padding: 6px 10px;
  background: none;
  color: #676666ff;
  border: 1px solid #d3d2d2ff;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  white-space: nowrap;

  &:hover {
    color: #b61301ff;
    border-color: #ea1700ff;
  }
`;
