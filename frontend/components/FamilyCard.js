export default function FamilyCard({ member, onDelete }) {
  return (
    <div className="bg-white rounded-2xl shadow p-5 flex flex-col gap-2 border border-gray-100">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-800">{member.name}</h2>
        <div className="flex items-center gap-2">
          <span className="text-sm text-white bg-blue-500 rounded-full px-3 py-0.5">
            {member.role}
          </span>
          <button onClick={() => onDelete(member.id)}
            className="text-gray-300 hover:text-red-500 transition-colors text-lg leading-none"
            title="Delete">
            ✕
          </button>
        </div>
      </div>
      <div className="text-sm text-gray-500 flex flex-wrap gap-x-4 gap-y-1">
        <span>Age: {member.age}</span>
        {member.occupation && <span>Occupation: {member.occupation}</span>}
        {member.city && <span>City: {member.city}</span>}
        {member.school && <span>School: {member.school}</span>}
      </div>
      {member.interests && (
        <p className="text-sm text-gray-500">Interests: {member.interests}</p>
      )}
      {member.notes && (
        <p className="text-sm text-gray-400 italic">{member.notes}</p>
      )}
    </div>
  );
}
