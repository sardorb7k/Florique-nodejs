const { Profile } = require("../models");
const path = require("path");
const fs = require("fs");

exports.showProfile = async (req, res) => {
  const profile = await Profile.findOne({
    where: { userId: req.session.user.id },
  });
  res.render("profile", {
    title: "Profile",
    user: req.session.user,
    profile,
  });
};

exports.updateProfile = async (req, res) => {
  const { firstName, lastName, address, phone } = req.body;
  let updateData = { firstName, lastName, address, phone };

  if (req.file) {
    updateData.image = "/uploads/" + req.file.filename;
  }

  const oldProfile = await Profile.findOne({
    where: { userId: req.session.user.id },
  });

  // delete old image if exists
  if (req.file && oldProfile.image) {
    const oldPath = path.join(__dirname, "../public", oldProfile.image);
    if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
  }

  await Profile.update(updateData, {
    where: { userId: req.session.user.id },
  });

  req.session.user.firstName = firstName;
  if (req.file) {
    req.session.user.profileImage = updateData.image;
  }
  res.redirect("/profile");
};
