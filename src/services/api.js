export const createUser = async (username) => {
  const resp = await fetch(
    `https://playground.4geeks.com/todo/users/${username}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify([]),
    }
  );
  return resp.json();
};
export const getTasks = async (username) => {
  try {
    const response = await fetch(
      `https://playground.4geeks.com/todo/users/${username}`
    );
    console.log(response.ok);
    console.log(response.status);

    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.log(error);
  }
};

export const createTask = async (username, task) => {
  try {
    const response = await fetch(
      `https://playground.4geeks.com/todo/todos/${username}`,
      {
        method: "POST",
        body: JSON.stringify(task),
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log(response.ok);
    console.log(response.status);
    const data = await response.json();
    console.log(data);
    return data;
  } catch (error) {
    console.log(error);
  }
};

export const deleteTask = async (id) => {
  try {
    const response = await fetch(
      `https://playground.4geeks.com/todo/todos/${id}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    console.log(response.ok);
    console.log(response.status);

    if (response.status === 204) {
      return true;
    }
    const text = await response.text();
    return text ? JSON.parse(text) : true;
  } catch (error) {
    console.log(error);
  }
};
