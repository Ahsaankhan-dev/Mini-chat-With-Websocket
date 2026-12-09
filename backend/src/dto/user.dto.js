const toUserDTO = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
});

export { toUserDTO };
