# Data Model: Phase IV: Local Kubernetes Deployment of the Todo Chatbot

## Entities

### User

Represents a user of the chatbot.

**Fields**:
- `_id`: `ObjectId` (Primary Key)
- `username`: `String` (Unique)
- `createdAt`: `Date`

### TodoItem

Represents a single todo item.

**Fields**:
- `_id`: `ObjectId` (Primary Key)
- `text`: `String`
- `completed`: `Boolean` (default: `false`)
- `createdAt`: `Date`
- `userId`: `ObjectId` (Foreign Key to User)

## Relationships

- A `User` can have many `TodoItems`.
- A `TodoItem` belongs to one `User`.
