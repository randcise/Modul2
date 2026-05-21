function process(users) {
  return users
    .filter(user => user.active === true && user.age > 18)
    .map(user => `${user.name} - ${user.age}`);
}