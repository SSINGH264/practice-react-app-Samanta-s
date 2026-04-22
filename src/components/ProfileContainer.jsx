// importing the ProfileCard component
import ProfileCard from "./ProfileCard";

// to hold and display multiple ProfileCard components
function ProfileContainer() {
  return (
    <div className="profile-container">
      
      <h1>User Profiles</h1>

      <div className="profile-grid">

        {/* Each ProfileCard is given different data through props */}
        <ProfileCard
          name="Alex"
          age={25}
          bio="A software engineer who loves hiking."
        />

        <ProfileCard
          name="Taylor"
          age={30}
          bio="A designer passionate about photography."
        />

        <ProfileCard
          name="Jordan"
          age={28}
          bio="A teacher who enjoys reading and traveling."
        />

      </div>
    </div>
  );
}

export default ProfileContainer;