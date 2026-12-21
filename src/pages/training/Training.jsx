import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  GraduationCap,
  Clock,
  CheckCircle,
  Plus,
  BookOpen,
  Award
} from 'lucide-react';

import useMyStore from '../../hooks/useMyStore';

import TrainingCard from '../../components/training/TrainingCard';
import SearchBar from '../../components/common/SearchBar';
import Pagination from '../../components/common/Pagination';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import EmptyState from '../../components/common/EmptyState';

import './Training.css';

const ITEMS_PER_PAGE = 9;

const Training = () => {
  const navigate = useNavigate();

  const {
    trainings = [],
    employees = [],
    deleteTraining,
    generateCertificate,
    getCertificateByTraining
  } = useMyStore();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);

  const [selectedTraining, setSelectedTraining] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  // DEPARTMENT
  const getDepartment = (training) => {
    const employee = employees.find(
      (item) => String(item.id) === String(training.employeeId)
    );

    return employee?.dept || 'Unknown';
  };

  // TRAINING STATISTICS
  const totalTraining = trainings.length;

  const pendingTraining = trainings.filter(
    (item) => item.status === 'Pending'
  ).length;

  const inProgressTraining = trainings.filter(
    (item) => item.status === 'In Progress'
  ).length;

  const completedTraining = trainings.filter(
    (item) => item.status === 'Completed'
  ).length;

  const completionPercentage = totalTraining > 0
    ? Math.round((completedTraining / totalTraining) * 100)
    : 0;

  // DEPARTMENT OPTIONS
  const departmentNames = [
    ...new Set(employees.map((employee) => employee.dept))
  ].filter(Boolean);

  // SEARCH AND FILTER
  const filteredTrainings = useMemo(() => {
    return trainings.filter((training) => {
      const searchText = search.trim().toLowerCase();

      const matchesSearch =
        String(training.employeeName || '').toLowerCase().includes(searchText) ||
        String(training.employeeId || '').toLowerCase().includes(searchText) ||
        String(training.operationName || '').toLowerCase().includes(searchText) ||
        String(training.trainerName || '').toLowerCase().includes(searchText) ||
        String(training.id || '').toLowerCase().includes(searchText);

      const employee = employees.find(
        (item) => String(item.id) === String(training.employeeId)
      );

      const matchesDepartment =
        departmentFilter === 'All' ||
        employee?.dept === departmentFilter;

      const matchesStatus =
        statusFilter === 'All' ||
        training.status === statusFilter;

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [
    trainings,
    employees,
    search,
    departmentFilter,
    statusFilter
  ]);

  // PAGINATION
  const totalPages = Math.ceil(
    filteredTrainings.length / ITEMS_PER_PAGE
  );

  const safeCurrentPage = Math.min(
    currentPage,
    Math.max(totalPages, 1)
  );

  const paginatedTrainings = filteredTrainings.slice(
    (safeCurrentPage - 1) * ITEMS_PER_PAGE,
    safeCurrentPage * ITEMS_PER_PAGE
  );

  // CREATE TRAINING
  const handleCreate = () => {
    setSelectedTraining(null);
    navigate('/training/create');
  };

  // EDIT TRAINING
  const handleEdit = (training) => {
    if (!training?.id) {
      alert('Training ID is missing.');
      return;
    }

    setSelectedTraining(null);

    navigate(
      `/training/edit/${encodeURIComponent(training.id)}`
    );
  };

  // VIEW TRAINING MODAL
  const handleView = (training) => {
    setSelectedTraining(training);
  };

  // GENERATE OR VIEW CERTIFICATE
  const handleCertificate = (training) => {
    if (!training) return;

    const isCompleted =
      String(training.status || '').trim().toLowerCase() === 'completed';

    const isProgressComplete =
      isCompleted || Number(training.progress) >= 100;

    if (!isCompleted || !isProgressComplete) {
      alert(
        'Certificate is available only after training is Completed and Progress is 100%.'
      );
      return;
    }

    try {
      // Check existing certificate
      const existingCertificate =
        typeof getCertificateByTraining === 'function'
          ? getCertificateByTraining(training.id)
          : null;

      if (existingCertificate?.id) {
        setSelectedTraining(null);
        navigate(
          `/training/certificates/${existingCertificate.id}`
        );
        return;
      }

      // Check generation function
      if (typeof generateCertificate !== 'function') {
        alert('Certificate generation function is unavailable.');
        return;
      }

      // Generate new certificate
      const result = generateCertificate(training.id);

      if (!result?.success || !result.certificate?.id) {
        alert(
          result?.message ||
          'Unable to generate certificate. Please try again.'
        );
        return;
      }

      setSelectedTraining(null);

      navigate(
        `/training/certificates/${result.certificate.id}`
      );

    } catch (error) {
      console.error('Certificate generation error:', error);

      alert(
        'Something went wrong while generating the certificate.'
      );
    }
  };

  // DELETE TRAINING
  const handleDelete = () => {
    if (!deleteTarget) return;

    deleteTraining(deleteTarget.id);

    setDeleteTarget(null);
    setSelectedTraining(null);
    setCurrentPage(1);
  };

  // SEARCH
  const handleSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  // SELECTED TRAINING STATUS
  const selectedTrainingCompleted =
    String(selectedTraining?.status || '').trim().toLowerCase() === 'completed';

  const selectedTrainingProgress =
    selectedTrainingCompleted
      ? 100
      : Math.min(
          100,
          Math.max(0, Number(selectedTraining?.progress) || 0)
        );

  const selectedExistingCertificate =
    selectedTraining && typeof getCertificateByTraining === 'function'
      ? getCertificateByTraining(selectedTraining.id)
      : null;

  return (
    <div className="training-page">

      {/* HEADER */}
      <div className="training-header">
        <div>
          <span className="training-eyebrow">
            GARMENT WORKFORCE DEVELOPMENT
          </span>

          <h1>
            <GraduationCap size={28} />
            Production Training Management
          </h1>

          <p>
            Plan, monitor and manage garment production operator
            training and skill development programs.
          </p>
        </div>

        <button
          type="button"
          className="training-add-btn"
          onClick={handleCreate}
        >
          <Plus size={18} />
          Create Training
        </button>
      </div>

      {/* STATISTICS */}
      <div className="training-stats">

        <div className="training-stat-card">
          <div className="training-stat-icon gold">
            <BookOpen size={21} />
          </div>

          <div>
            <span>Total Training Records</span>
            <h2>{totalTraining}</h2>
          </div>
        </div>

        <div className="training-stat-card">
          <div className="training-stat-icon orange">
            <Clock size={21} />
          </div>

          <div>
            <span>Pending Training</span>
            <h2>{pendingTraining}</h2>
          </div>
        </div>

        <div className="training-stat-card">
          <div className="training-stat-icon blue">
            <GraduationCap size={21} />
          </div>

          <div>
            <span>Training In Progress</span>
            <h2>{inProgressTraining}</h2>
          </div>
        </div>

        <div className="training-stat-card">
          <div className="training-stat-icon green">
            <CheckCircle size={21} />
          </div>

          <div>
            <span>Completed Training</span>
            <h2>{completedTraining}</h2>
          </div>
        </div>

      </div>

      {/* TRAINING OVERVIEW */}
      <div className="training-overview">
        <div className="training-overview-heading">
          <div>
            <h3>Production Training Completion Overview</h3>

            <p>
              Overall garment production employee training progress.
            </p>
          </div>

          <strong>{completionPercentage}%</strong>
        </div>

        <div className="training-overview-track">
          <div
            className="training-overview-fill"
            style={{
              width: `${completionPercentage}%`
            }}
          />
        </div>

        <div className="training-overview-footer">
          <span>{completedTraining} Completed</span>
          <span>{totalTraining - completedTraining} Remaining</span>
        </div>
      </div>

      {/* SEARCH AND FILTERS */}
      <div className="training-toolbar">

        <div className="training-search">
          <SearchBar
            value={search}
            onChange={handleSearch}
            placeholder="Search operator, operation, trainer..."
          />
        </div>

        <select
          value={departmentFilter}
          onChange={(e) => {
            setDepartmentFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="All">All Production Departments</option>

          {departmentNames.map((department) => (
            <option key={department} value={department}>
              {department}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="All">All Training Status</option>
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

      </div>

      {/* TRAINING LIST HEADER */}
      <div className="training-list-heading">
        <div>
          <h3>Garment Production Training Programs</h3>

          <p>
            Manage department-wise operator training assignments.
          </p>
        </div>

        <span>{filteredTrainings.length} records found</span>
      </div>

      {/* TRAINING CARDS */}
      {filteredTrainings.length === 0 ? (
        <EmptyState
          icon="🎓"
          title="No Production Training Records Found"
          description="Create a training program or change your filters to see records."
          actionText="Create Training"
          onAction={handleCreate}
        />
      ) : (
        <>
          <div className="training-card-grid">
            {paginatedTrainings.map((training) => (
              <TrainingCard
                key={training.id}
                training={training}
                onView={handleView}
                onEdit={handleEdit}
                onDelete={() => setDeleteTarget(training)}
              />
            ))}
          </div>

          <Pagination
            currentPage={safeCurrentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            totalItems={filteredTrainings.length}
            itemsPerPage={ITEMS_PER_PAGE}
          />
        </>
      )}

      {/* TRAINING DETAILS MODAL */}
      {selectedTraining && (
        <div
          className="training-modal-overlay"
          onClick={() => setSelectedTraining(null)}
        >
          <div
            className="training-details-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="training-modal-header">
              <div>
                <span>PRODUCTION TRAINING DETAILS</span>

                <h2>
                  {selectedTraining.operationName}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedTraining(null)}
                aria-label="Close training details"
              >
                ×
              </button>
            </div>

            <div className="training-details-grid">

              <div>
                <span>Training ID</span>
                <strong>{selectedTraining.id}</strong>
              </div>

              <div>
                <span>Production Employee</span>
                <strong>{selectedTraining.employeeName || '—'}</strong>
              </div>

              <div>
                <span>Employee ID</span>
                <strong>{selectedTraining.employeeId || '—'}</strong>
              </div>

              <div>
                <span>Production Department</span>
                <strong>{getDepartment(selectedTraining)}</strong>
              </div>

              <div>
                <span>Garment Production Operation</span>
                <strong>{selectedTraining.operationName || '—'}</strong>
              </div>

              <div>
                <span>Training Instructor</span>
                <strong>{selectedTraining.trainerName || '—'}</strong>
              </div>

              <div>
                <span>Training Start Date</span>
                <strong>{selectedTraining.startDate || '—'}</strong>
              </div>

              <div>
                <span>Training End Date</span>
                <strong>{selectedTraining.endDate || '—'}</strong>
              </div>

              <div>
                <span>Training Status</span>
                <strong>{selectedTraining.status || 'Pending'}</strong>
              </div>

              <div>
                <span>Training Progress</span>
                <strong>{selectedTrainingProgress}%</strong>
              </div>

            </div>

            {/* PROGRESS */}
            <div className="training-modal-progress">
              <div>
                <span>Training Progress</span>

                <strong>
                  {selectedTrainingProgress}%
                </strong>
              </div>

              <div className="training-modal-track">
                <div
                  style={{
                    width: `${selectedTrainingProgress}%`
                  }}
                />
              </div>
            </div>

            {/* MODAL ACTIONS */}
            <div className="training-modal-actions">

              {selectedTrainingCompleted && selectedTrainingProgress === 100 && (
                <button
                  type="button"
                  className="training-modal-certificate"
                  onClick={() => handleCertificate(selectedTraining)}
                >
                  <Award size={16} />

                  {selectedExistingCertificate
                    ? 'View Certificate'
                    : 'Generate Certificate'}
                </button>
              )}

              <button
                type="button"
                className="training-modal-close"
                onClick={() => setSelectedTraining(null)}
              >
                Close
              </button>

              <button
                type="button"
                className="training-modal-edit"
                onClick={() => handleEdit(selectedTraining)}
              >
                Edit Training
              </button>

            </div>

          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        title="Delete Training Record?"
        message={`Are you sure you want to delete the training record for "${deleteTarget?.employeeName || 'this operator'}"?`}
        confirmText="Delete Training"
        cancelText="Cancel"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />

    </div>
  );
};

export default Training;