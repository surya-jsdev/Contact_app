import { Link, useNavigate, useParams } from "react-router-dom";
import {
  deleteContact,
  selectContactById,
  selectContactError,
  selectContactStatus,
} from "../features/contacts/contactsSlice";
import { useToast } from "../customhooks/useToast";
import { useAppDispatch, useAppSelector } from "../store/hooks";

function ContactDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const showToast = useToast();
  const contact = useAppSelector((state) => selectContactById(state, id));
  const status = useAppSelector(selectContactStatus);
  const error = useAppSelector(selectContactError);
  const loading = status === "idle" || status === "loading";

  const handleDelete = async () => {
    if (!contact) {
      return;
    }
    const contactId = contact.id ?? contact._id;
    if (!contactId) {
      return;
    }
    if (!window.confirm(`Are you sure you want to delete ${contact.name}?`)) {
      return;
    }

    try {
      await dispatch(deleteContact(contactId)).unwrap();
      showToast("Contact deleted successfully.");
      navigate("/");
    } catch (deleteError) {
      console.error("Error deleting contact:", deleteError);
    }
  };

  if (loading) {
    return <p className="mx-auto my-8 w-[min(520px,calc(100%-32px))]">Loading contact...</p>;
  }

  if (error && !contact) {
    return (
      <main className="mx-auto my-8 grid w-[min(520px,calc(100%-32px))] gap-3" role="alert">
        <p>{error}</p>
      </main>
    );
  }

  if (!contact) {
    return (
      <main className="mx-auto my-8 grid w-[min(520px,calc(100%-32px))] gap-3">
        <p>Contact not found.</p>
       
      </main>
    );
  }

  return (
    <main className="mx-auto my-6 w-[min(500px,calc(100%-32px))]">
     
      <section className="rounded-xl border border-[#e0e7f1] bg-white p-5.5 shadow-[0_2px_8px_rgb(23_36_59_/_5%)]">
        <h1 className="mb-4.5 text-xl">Contact Details</h1>
        <dl className="grid gap-3.5">
          <div>
            <dt className="text-[0.8rem] text-[#59677d]">Name</dt>
            <dd className="mt-0.75">{contact.name}</dd>
          </div>
          <div>
            <dt className="text-[0.8rem] text-[#59677d]">Email</dt>
            <dd className="mt-0.75">{contact.email || contact.Email || "Not provided"}</dd>
          </div>
          <div>
            <dt className="text-[0.8rem] text-[#59677d]">Phone</dt>
            <dd className="mt-0.75">{contact.phone || contact.Phone || "Not provided"}</dd>
          </div>
          <div>
            <dt className="text-[0.8rem] text-[#59677d]">Group</dt>
            <dd className="mt-0.75">{contact.group || contact.Group || "Not provided"}</dd>
          </div>
        </dl>
     
        {error && <p role="alert">{error}</p>}

        <div className="mt-5.5 flex flex-wrap gap-2.5">
          <Link className="inline-flex min-h-3.5 items-center justify-center rounded-[5px] border-0 bg-[#2861e8] p-1.5 text-white no-underline" to={`/edit/${id}`}>
            Edit Contact
          </Link>
          <button
            className="inline-flex min-h-3.5 cursor-pointer items-center justify-center rounded-[5px] border-0 bg-[#c62828] p-1.5 text-white"
            type="button"
            onClick={handleDelete}
          >
            Delete Contact
          </button>
          <Link className="inline-flex min-h-8.5 items-center justify-center rounded-[5px] bg-[#2861e8] px-2 py-1.5 text-white no-underline" to="/">
            Back to contacts
          </Link>
        </div>
      </section>
    </main>
  );
}

export default ContactDetails; 
