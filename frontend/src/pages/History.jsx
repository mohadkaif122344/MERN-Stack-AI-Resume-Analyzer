import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { FileSearch, LoaderCircle } from "lucide-react";
import { AuthContext } from "../context/AuthProvider";
import HistoryHeader from "../components/History/HistoryHeader";
import HistoryCard from "../components/History/HistoryCard";
import TextModal from "../components/History/TextModal";
import DeleteModal from "../components/History/DeleteModal";

const History = () => {
  const { API } = useContext(AuthContext);
  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState("");
  const [deleteTargetId, setDeleteTargetId] = useState("");
  const [modalContent, setModalContent] = useState("");
  const [modalTitle, setModalTitle] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`${API}/api/analyzer/history`,{withCredentials: true});
      setAnalyses(data);
    } catch (error) {
      toast.error(error.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const openModal = (title, content) => {
    setModalTitle(title);
    setModalContent(content);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalTitle("");
    setModalContent("");
  };

  const openDeleteModal = (analysisId) => {
    setDeleteTargetId(analysisId);
  };

  const closeDeleteModal = () => {
    if (deletingId) return;
    setDeleteTargetId("");
  };

  const handleDeleteAnalysis = async () => {
    if (!deleteTargetId || deletingId) return;
    try {
      setDeletingId(deleteTargetId);
      await axios.delete(`${API}/api/analyzer/${deleteTargetId}`,
        {withCredentials: true});
      setAnalyses((prev) =>
        prev.filter((analysis) => analysis._id !== deleteTargetId)
      );
      setDeleteTargetId("");
      toast.success("Analysis deleted successfully!");
    } catch (error) {
      toast.error(
        error.response?.data?.message);
    } finally {
      setDeletingId("");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <HistoryHeader total={analyses.length} />
      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        {loading && (
          <div className="flex min-h-87.5 flex-col items-center justify-center rounded-3xl border border-white/10 bg-slate-900/60">
            <LoaderCircle
              size={36}
              className="animate-spin text-cyan-400" />
            <p className="mt-4 text-sm font-medium text-slate-300">
              Loading your analysis history...
            </p>
          </div>
        )}
        {!loading && analyses.length === 0 && (
          <div className="flex min-h-112.5 flex-col items-center justify-center rounded-3xl border border-white/10 bg-slate-900/60 px-5 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
              <FileSearch size={38} />
            </div>
            <h2 className="mt-6 text-2xl font-bold text-white">
              No Analysis History Yet
            </h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">
              You haven't saved any resume analysis yet. Analyze your resume
              and save the results to see them here.
            </p>
            <Link
              to="/dashboard"
              className="mt-7 inline-flex items-center rounded-xl bg-cyan-400 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-300">
              Analyze Your Resume
            </Link>
          </div>
        )}
        {!loading && analyses.length > 0 && (
          <div className="space-y-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-bold text-white">
                  Your Saved Analyses
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  All your previous resume evaluation results.
                </p>
              </div>
              <p className="text-sm text-slate-400">
                {analyses.length}
                {analyses.length === 1 ? "Record" : "Records"}
              </p>
            </div>
            {analyses.map((analysis, index) => (
              <HistoryCard
                key={analysis._id}
                analysis={analysis}
                index={index}
                total={analyses.length}
                onView={openModal}
                onDelete={openDeleteModal}
                deleting={deletingId === analysis._id}
              />
            ))}
          </div>
        )}
      </main>
      <TextModal
        isOpen={isModalOpen}
        title={modalTitle}
        content={modalContent}
        onClose={closeModal}
      />
      <DeleteModal
        isOpen={Boolean(deleteTargetId)}
        onClose={closeDeleteModal}
        onConfirm={handleDeleteAnalysis}
        loading={Boolean(deletingId)}
      />
    </div>
  );
};

export default History;
