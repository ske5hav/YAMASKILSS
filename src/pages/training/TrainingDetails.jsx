import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import {
  ArrowLeft,
  Pencil,
  GraduationCap,
  User,
  Users,
  CalendarDays,
  ClipboardCheck,
  BookOpen,
  Building2,
  Clock,
  CheckCircle,
  AlertCircle,
  Award,
  FileCheck,
  Download
} from 'lucide-react';

import useMyStore from '../../hooks/useMyStore';

import SkillLevel from '../../components/skills/SkillLevel';
import EmptyState from '../../components/common/EmptyState';

import { scoreKey } from '../../utils/skills';

import './TrainingDetails.css';

const TrainingDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    trainings = [],
    employees = [],
    operations = [],
    scores = {},
    generateCertificate,
    getCertificateByTraining
  } = useMyStore();

  // =====================================
  // FIND TRAINING RECORD
  // =====================================

  const training = trainings.find(
    (item) => String(item.id) === String(id)
  );

  // =====================================
  // FIND EMPLOYEE
  // =====================================

  const employee = employees.find(
    (item) => String(item.id) === String(training?.employeeId)
  );

  // =====================================
  // FIND OPERATION
  // =====================================

  const operation = operations.find(
    (item) =>
      String(item.name).toLowerCase() ===
      String(training?.operationName || '').toLowerCase()
  );

  // =====================================
  // FIND TRAINER
  // =====================================

  const trainer = employees.find(
    (item) => String(item.id) === String(training?.trainerId)
  );

  // =====================================
  // GET ILUO SKILL SCORE
  // =====================================

  const skillScore = employee && training
    ? scores[scoreKey(employee.id, training.operationName)]
    : undefined;

  // =====================================
  // NORMALIZE TRAINING STATUS
  // =====================================

  const normalizedStatus = String(training?.status || '')
    .trim()
    .toLowerCase();

  const rawProgress = Number(training?.progress);

  const progress = normalizedStatus === 'completed'
    ? 100
    : Math.min(
        100,
        Math.max(
          0,
          Number.isFinite(rawProgress) ? rawProgress : 0
        )
      );

  const isTrainingCompleted =
    normalizedStatus === 'completed' && progress === 100;

  const statusClass = normalizedStatus.replace(/\s+/g, '-');

  // =====================================
  // FIND EXISTING CERTIFICATE
  // =====================================

  const existingCertificate =
    training && typeof getCertificateByTraining === 'function'
      ? getCertificateByTraining(training.id)
      : null;

  // =====================================
  // GENERATE OR VIEW CERTIFICATE
  // =====================================

  const handleCertificate = () => {

    if (!isTrainingCompleted) {
      alert(
        'Certificate is available only after training completion.'
      );
      return;
    }

    // If certificate already exists, open it
    if (existingCertificate) {
      navigate(
        `/training/certificates/${existingCertificate.id}`
      );
      return;
    }

    // Check certificate generation function
    if (typeof generateCertificate !== 'function') {
      alert(
        'Certificate generation function is not available.'
      );
      return;
    }

    try {

      // Generate certificate from MyStore
      const result = generateCertificate(training.id);

      // Check generation result
      if (!result || !result.success) {
        alert(
          result?.message ||
          'Unable to generate certificate. Please try again.'
        );
        return;
      }

      // Get actual certificate object
      const newCertificate = result.certificate;

      if (!newCertificate?.id) {
        alert(
          'Certificate generated, but certificate ID is missing.'
        );
        return;
      }

      // Open certificate preview
      navigate(
        `/training/certificates/${newCertificate.id}`
      );

    } catch (error) {

      console.error(
        'Certificate generation error:',
        error
      );

      alert(
        'Something went wrong while generating the certificate.'
      );

    }
  };

  // =====================================
  // TRAINING NOT FOUND
  // =====================================

  if (!training) {
    return (
      <div className="training-details-page">

        <button
          className="training-details-back"
          onClick={() => navigate('/training')}
        >
          <ArrowLeft size={17} />
          Back to Training
        </button>

        <EmptyState
          icon="🎓"
          title="Training Record Not Found"
          description="This production training record may have been deleted or the ID is incorrect."
          actionText="Go to Training"
          onAction={() => navigate('/training')}
        />

      </div>
    );
  }

  // =====================================
  // MAIN PAGE
  // =====================================

  return (
    <div className="training-details-page">

      {/* HEADER */}

      <div className="training-details-page-header">

        <div>

          <button
            className="training-details-back"
            onClick={() => navigate('/training')}
          >
            <ArrowLeft size={16} />
            Back to Training
          </button>

          <span className="training-details-eyebrow">
            GARMENT WORKFORCE / TRAINING DETAILS
          </span>

          <h1>
            <GraduationCap size={28} />
            Production Training Details
          </h1>

          <p>
            Training ID: <strong>{training.id}</strong>
          </p>

        </div>

        <button
          className="training-details-edit-btn"
          onClick={() =>
            navigate(`/training/edit/${training.id}`)
          }
        >
          <Pencil size={17} />
          Edit Training
        </button>

      </div>

      {/* TRAINING STATUS BANNER */}

      <div className="training-details-status-banner">

        <div className="training-details-status-icon">

          {isTrainingCompleted
            ? <CheckCircle size={25} />
            : <Clock size={25} />
          }

        </div>

        <div className="training-details-status-info">

          <span>PRODUCTION TRAINING STATUS</span>

          <h2>{training.status || 'Not Set'}</h2>

          <p>
            {isTrainingCompleted
              ? 'This garment production training program has been completed.'
              : normalizedStatus === 'in progress'
                ? 'This production employee is currently undergoing training.'
                : 'This production training program is waiting to start.'
            }
          </p>

        </div>

        <div className="training-details-status-progress">

          <strong>{progress}%</strong>
          <span>Training Progress</span>

        </div>

      </div>

      {/* MAIN INFORMATION GRID */}

      <div className="training-details-grid">

        {/* EMPLOYEE INFORMATION */}

        <section className="training-details-card">

          <div className="training-details-card-heading">
            <User size={19} />
            <h3>Production Employee Information</h3>
          </div>

          <div className="training-details-information">

            <div className="training-details-info-item">
              <span>Employee Name</span>
              <strong>
                {training.employeeName || employee?.name || '—'}
              </strong>
            </div>

            <div className="training-details-info-item">
              <span>Employee ID</span>
              <strong>{training.employeeId || '—'}</strong>
            </div>

            <div className="training-details-info-item">
              <span>Production Department</span>
              <strong>{employee?.dept || '—'}</strong>
            </div>

            <div className="training-details-info-item">
              <span>Designation</span>
              <strong>{employee?.designation || '—'}</strong>
            </div>

            <div className="training-details-info-item">
              <span>Production Shift</span>
              <strong>{employee?.shift || '—'}</strong>
            </div>

            <div className="training-details-info-item">
              <span>Experience</span>
              <strong>
                {employee?.exp !== undefined
                  ? `${employee.exp} Years`
                  : '—'}
              </strong>
            </div>

          </div>

          {employee && (
            <button
              className="training-details-link-btn"
              onClick={() =>
                navigate(`/employees/view/${employee.id}`)
              }
            >
              View Employee Profile
            </button>
          )}

        </section>

        {/* OPERATION INFORMATION */}

        <section className="training-details-card">

          <div className="training-details-card-heading">
            <Building2 size={19} />
            <h3>Production Operation Information</h3>
          </div>

          <div className="training-details-information">

            <div className="training-details-info-item">
              <span>Operation Name</span>
              <strong>{training.operationName || '—'}</strong>
            </div>

            <div className="training-details-info-item">
              <span>Operation ID</span>
              <strong>{operation?.id || '—'}</strong>
            </div>

            <div className="training-details-info-item">
              <span>Production Department</span>
              <strong>
                {operation?.dept || employee?.dept || '—'}
              </strong>
            </div>

            <div className="training-details-info-item">
              <span>Machine</span>
              <strong>{operation?.machine || '—'}</strong>
            </div>

            <div className="training-details-info-item">
              <span>Required Operators</span>
              <strong>{operation?.required ?? '—'}</strong>
            </div>

          </div>

        </section>

        {/* TRAINER INFORMATION */}

        <section className="training-details-card">

          <div className="training-details-card-heading">
            <Users size={19} />
            <h3>Training Instructor Information</h3>
          </div>

          <div className="training-details-information">

            <div className="training-details-info-item">
              <span>Instructor Name</span>
              <strong>
                {training.trainerName || trainer?.name || '—'}
              </strong>
            </div>

            <div className="training-details-info-item">
              <span>Instructor ID</span>
              <strong>{training.trainerId || '—'}</strong>
            </div>

            <div className="training-details-info-item">
              <span>Instructor Department</span>
              <strong>{trainer?.dept || '—'}</strong>
            </div>

            <div className="training-details-info-item">
              <span>Instructor Designation</span>
              <strong>{trainer?.designation || '—'}</strong>
            </div>

          </div>

        </section>

        {/* TRAINING SCHEDULE */}

        <section className="training-details-card">

          <div className="training-details-card-heading">
            <CalendarDays size={19} />
            <h3>Production Training Schedule</h3>
          </div>

          <div className="training-details-information">

            <div className="training-details-info-item">
              <span>Training Start Date</span>
              <strong>{training.startDate || '—'}</strong>
            </div>

            <div className="training-details-info-item">
              <span>Training End Date</span>
              <strong>{training.endDate || '—'}</strong>
            </div>

            <div className="training-details-info-item">
              <span>Training Status</span>
              <strong>{training.status || '—'}</strong>
            </div>

          </div>

        </section>

      </div>

      {/* TRAINING PROGRESS */}

      <section className="training-details-card training-details-progress-card">

        <div className="training-details-card-heading">
          <ClipboardCheck size={19} />
          <h3>Production Training Progress</h3>
        </div>

        <div className="training-details-progress-heading">

          <div>
            <span>Overall Training Completion</span>
            <h2>{progress}%</h2>
          </div>

          <span className={`training-details-badge ${statusClass}`}>
            {training.status || 'Not Set'}
          </span>

        </div>

        <div className="training-details-progress-track">

          <div
            className="training-details-progress-fill"
            style={{ width: `${progress}%` }}
          />

        </div>

        <div className="training-details-progress-labels">
          <span>0% Started</span>
          <span>100% Completed</span>
        </div>

      </section>

      {/* CERTIFICATE SECTION */}

      <section className="training-details-card training-details-certificate-card">

        <div className="training-details-card-heading">
          <Award size={20} />
          <h3>Training Completion Certificate</h3>
        </div>

        {isTrainingCompleted ? (

          <div className="training-details-certificate-content">

            <div className="training-details-certificate-icon">
              <FileCheck size={32} />
            </div>

            <div className="training-details-certificate-info">

              <h3>
                {existingCertificate
                  ? 'Certificate Generated'
                  : 'Training Successfully Completed'}
              </h3>

              <p>
                {existingCertificate
                  ? `Certificate ID: ${existingCertificate.certificateId || existingCertificate.id}`
                  : 'This employee is eligible for a training completion certificate.'}
              </p>

            </div>

            <button
              type="button"
              className="training-details-certificate-btn"
              onClick={handleCertificate}
            >

              {existingCertificate ? (
                <>
                  <Download size={17} />
                  View Certificate
                </>
              ) : (
                <>
                  <Award size={17} />
                  Generate Certificate
                </>
              )}

            </button>

          </div>

        ) : (

          <div className="training-details-certificate-locked">

            <AlertCircle size={21} />

            <div>
              <strong>Certificate Not Available Yet</strong>

              <p>
                Complete the training and set its status to Completed
                to generate the certificate.
              </p>
            </div>

          </div>

        )}

      </section>

      {/* CURRENT SKILL LEVEL */}

      <section className="training-details-card training-details-skill-card">

        <div className="training-details-card-heading">
          <BookOpen size={19} />
          <h3>Current Production Operation Skill Level</h3>
        </div>

        <p className="training-details-skill-description">
          Current ILUO skill assessment for this production employee
          and garment manufacturing operation. This is based on
          the latest saved skill score.
        </p>

        {skillScore !== undefined && skillScore !== null ? (

          <div className="training-details-skill-result">

            <SkillLevel
              score={Number(skillScore)}
              showLabel={true}
              showScore={true}
              size="large"
            />

          </div>

        ) : (

          <div className="training-details-no-assessment">
            <AlertCircle size={20} />
            <span>
              No skill assessment has been recorded for this operation.
            </span>
          </div>

        )}

      </section>

      {/* BOTTOM ACTIONS */}

      <div className="training-details-bottom-actions">

        <button
          className="training-details-cancel-btn"
          onClick={() => navigate('/training')}
        >
          Back to Training List
        </button>

        <button
          className="training-details-edit-btn"
          onClick={() =>
            navigate(`/training/edit/${training.id}`)
          }
        >
          <Pencil size={16} />
          Edit Training
        </button>

      </div>

    </div>
  );
};

export default TrainingDetails;