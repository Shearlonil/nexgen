import { Modal, Button } from "rsuite";

const ConfirmDialog = ({ show, handleClose, handleConfirm, message }) => {
    return (
        <Modal backdrop="static" open={show} onClose={handleClose}>
            <Modal.Header>
                <Modal.Title>Confirmation</Modal.Title>
            </Modal.Header>
            <Modal.Body>{message}</Modal.Body>
            <Modal.Footer>
                <Button appearance="danger" onClick={handleClose}>
                    Cancel
                </Button>
                <Button appearance="primary" onClick={handleConfirm}>
                    Confirm
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default ConfirmDialog;